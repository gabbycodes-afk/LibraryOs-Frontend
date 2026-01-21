import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout({ onSearch }) {
    return (
        <>
            {/* The Navbar calls onSearch when the user types and hits enter */}
            <Navbar onSearch={onSearch} />
            
            <div className="pt-4">
                {/* FIX: Pass onSearch through the context provider of the Outlet.
                   This makes it available to Home.jsx or any other sub-page.
                */}
                <Outlet context={[onSearch]} /> 
            </div>
        </>
    );
}

export default Layout;