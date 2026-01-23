import { useState } from "react";
import axios from "axios"; // 1. Use clean axios for Auth
import api from "../api";
import { useNavigate } from "react-router-dom";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import { Loader2 } from "lucide-react";

function Form({ route, method }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const isRegister = method === "register";
    const title = isRegister ? "Create Account" : "Welcome Back";

    // 2. Base URL for Render
    const BASE_URL = "https://libraryos-3b18.onrender.com";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = { username, password };
        if (isRegister) {
            data.first_name = firstName;
            data.last_name = lastName;
            data.email = email;
        }

        try {
            const BASE_URL = window.location.hostname === "localhost" 
                ? "http://127.0.0.1:8000" 
                : "https://libraryos-3b18.onrender.com";
            // 3. We use axios.post instead of api.post to avoid the "Expired Token" interceptor
            const res = await axios.post(`${BASE_URL}${route}`, data);
            
            if (method === "login") {
                localStorage.setItem(ACCESS_TOKEN, res.data.access);
                localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
                
                // Store user details for UI
                localStorage.setItem("first_name", res.data.first_name || username);
                localStorage.setItem("last_name", res.data.last_name || "");
                localStorage.setItem("email", res.data.email || "");
                
                navigate("/");
                window.location.reload(); 
            } else {
                alert("Registration successful! Please login.");
                navigate("/login");
            }
        } catch (error) {
            console.error("Authentication error:", error);
            // Handling the specific Render "Wake up" or Validation errors
            const errorMessage = error.response?.data?.detail || 
                                 (error.code === "ERR_NETWORK" ? "Server is waking up. Please try again in 30 seconds." : "Something went wrong.");
            alert(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
            <h1 className="text-2xl font-bold text-center text-slate-900 mb-2">{title}</h1>
            <p className="text-center text-slate-500 text-sm mb-8">
                {isRegister ? "Join LibraryOs to manage your books" : "Enter your credentials to access your library"}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {isRegister && (
                    <>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5 text-left">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">First Name</label>
                                <input 
                                    className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                                    type="text" 
                                    value={firstName} 
                                    onChange={(e) => setFirstName(e.target.value)} 
                                    placeholder="John" 
                                    required 
                                />
                            </div>
                            <div className="flex flex-col gap-1.5 text-left">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Last Name</label>
                                <input 
                                    className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                                    type="text" 
                                    value={lastName} 
                                    onChange={(e) => setLastName(e.target.value)} 
                                    placeholder="Doe" 
                                    required 
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5 text-left">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                            <input 
                                className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                placeholder="john@example.com" 
                                required 
                            />
                        </div>
                    </>
                )}

                <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Username</label>
                    <input 
                        className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                        type="text" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        placeholder="johndoe123" 
                        required 
                    />
                </div>

                <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Password</label>
                    <input 
                        className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        placeholder="••••••••" 
                        required 
                    />
                </div>

                <button 
                    type="submit" 
                    disabled={loading} 
                    className="w-full mt-4 flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg disabled:opacity-50"
                >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : (isRegister ? "Create Account" : "Sign In")}
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-sm text-slate-600">
                    {isRegister ? "Already have an account?" : "New to LibraryOs?"}
                    <button 
                        onClick={() => navigate(isRegister ? "/login" : "/register")} 
                        className="text-blue-600 font-bold ml-1 hover:underline"
                    >
                        {isRegister ? "Login here" : "Register here"}
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Form;