import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../api";
import { BookOpen, LayoutDashboard, LogOut, Search, ChevronDown, Settings } from "lucide-react";

function Navbar({ onSearch }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const firstName = localStorage.getItem("first_name") || "User";
    const userInitial = firstName.charAt(0).toUpperCase();

    const handleSearchSubmit = async (e) => {
        e.preventDefault();
        const query = searchTerm.trim();
        if (!query) return;

        if (location.pathname !== "/") {
            navigate("/");
            setTimeout(() => performSearch(query), 150);
        } else {
            performSearch(query);
        }
    };

    const performSearch = async (query) => {
        try {
            const response = await api.get(`/api/books/search/?q=${encodeURIComponent(query)}`);
            if (onSearch) {
                onSearch(response.data); 
            }
        } catch (err) {
            console.error("Search failed:", err);
            if (err.response?.status === 401) {
                alert("Your session has expired. Please log in again.");
                handleLogout();
            }
            if (onSearch) onSearch([]);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        setDropdownOpen(false);
        navigate("/login");
    };

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 md:px-6 py-3">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
                
                {/* Logo Section */}
                <Link to="/" className="flex items-center gap-2 group shrink-0">
                    <div className="bg-blue-600 p-2 rounded-lg group-hover:bg-blue-700 transition-colors">
                        <BookOpen className="text-white" size={20} md={24} />
                    </div>
                    <span className="text-lg md:text-xl font-bold tracking-tight text-slate-800 hidden xs:block">
                        Library<span className="text-blue-600">Os</span>
                    </span>
                </Link>

                {/* Search Bar - FIXED: Removed 'hidden' on mobile */}
                <div className="flex flex-1 max-w-md mx-2 md:mx-8">
                    <form onSubmit={handleSearchSubmit} className="relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} md={18} />
                        <input 
                            type="text" 
                            placeholder="Search books..." 
                            className="w-full bg-slate-100 border-none rounded-full py-2 pl-9 pr-4 focus:ring-2 focus:ring-blue-500 outline-none text-xs md:text-sm transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button type="submit" className="sr-only">Search</button>
                    </form>
                </div>

                {/* Navigation & Profile */}
                <div className="flex items-center gap-2 md:gap-4 shrink-0">
                    <div className="hidden md:flex items-center gap-6 mr-2">
                        <Link to="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors flex items-center gap-1">
                            <BookOpen size={18} />
                            <span>Home</span>
                        </Link>
                        
                        <Link to="/dashboard" className="text-slate-600 hover:text-blue-600 font-medium transition-colors flex items-center gap-1">
                            <LayoutDashboard size={18} />
                            <span>Dashboard</span>
                        </Link>
                    </div>

                    <div className="hidden md:block h-6 w-[1px] bg-slate-200 mx-2"></div>

                    {/* Profile Dropdown */}
                    <div className="relative">
                        <button 
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="flex items-center gap-2 p-1 hover:bg-slate-100 rounded-full transition-all"
                        >
                            <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm overflow-hidden">
                                {userInitial}
                            </div>
                            <ChevronDown size={14} className={`text-slate-400 transition-transform hidden sm:block ${dropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {dropdownOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)}></div>
                                <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-100 rounded-2xl shadow-xl py-2 z-20 animate-in fade-in zoom-in duration-200">
                                    <div className="px-4 py-2 border-b border-slate-50 mb-1">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Account</p>
                                        <p className="text-xs text-slate-500 truncate">{firstName}</p>
                                    </div>
                                    
                                    <Link 
                                        to="/profile" 
                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                        onClick={() => setDropdownOpen(false)}
                                    >
                                        <Settings size={16} />
                                        Edit Profile
                                    </Link>

                                    <Link 
                                        to="/dashboard" 
                                        className="md:hidden flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                        onClick={() => setDropdownOpen(false)}
                                    >
                                        <LayoutDashboard size={16} />
                                        Dashboard
                                    </Link>

                                    <hr className="my-1 border-slate-100" />
                                    
                                    <button 
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                    >
                                        <LogOut size={16} />
                                        Logout
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;