import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import api from "../api";
import { REFRESH_TOKEN, ACCESS_TOKEN } from "../constants";
import { useState, useEffect } from "react";
// 1. Import your custom Loader instead of raw lucide icons
import Loader from "./Loader"; 

function ProtectedRoute({ children }) {
    const [isAuthorized, setIsAuthorized] = useState(null);

    useEffect(() => {
        let isMounted = true; // Track if component is still active

        const auth = async () => {
            const token = localStorage.getItem(ACCESS_TOKEN);
            if (!token) {
                if (isMounted) setIsAuthorized(false);
                return;
            }

            try {
                const decoded = jwtDecode(token);
                const tokenExpiration = decoded.exp;
                const now = Date.now() / 1000;

                if (tokenExpiration < now) {
                    // Token expired, attempt refresh
                    const refreshTokenValue = localStorage.getItem(REFRESH_TOKEN);
                    
                    // 2. CHECK: Only call API if we actually have a refresh token
                    if (!refreshTokenValue) {
                        if (isMounted) setIsAuthorized(false);
                        return;
                    }

                    const res = await api.post("/api/token/refresh/", {
                        refresh: refreshTokenValue,
                    });

                    if (res.status === 200) {
                        localStorage.setItem(ACCESS_TOKEN, res.data.access);
                        if (isMounted) setIsAuthorized(true);
                    } else {
                        if (isMounted) setIsAuthorized(false);
                    }
                } else {
                    if (isMounted) setIsAuthorized(true);
                }
            } catch (error) {
                console.error("Auth error:", error);
                if (isMounted) setIsAuthorized(false);
            }
        };

        auth();

        // 3. CLEANUP: Prevent state updates on unmounted component
        return () => { isMounted = false; };
    }, []);

    if (isAuthorized === null) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-slate-50">
                <div className="text-center">
                    <Loader />
                    <p className="text-slate-400 text-xs mt-4 font-bold uppercase tracking-widest">
                        Security Check...
                    </p>
                </div>
            </div>
        );
    }

    return isAuthorized ? children : <Navigate to="/login" />;
}

export default ProtectedRoute;