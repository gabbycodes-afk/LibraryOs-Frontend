import { useParams, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ExternalLink, RefreshCw } from "lucide-react";

function Reader() {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    
    // Retrieve the link and title passed from BookCard state
    const { link, title } = location.state || {};

    // Fallback: If for some reason the state is lost, reconstruct the Google link using the ID
    const activeLink = link || `https://books.google.com/books?vid=ISBN${id}&printsec=frontcover&output=embed`;

    if (!activeLink) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
                <p className="text-slate-500 font-medium">Reader link missing.</p>
                <button onClick={() => navigate("/")} className="mt-4 text-blue-600 font-bold">
                    Go Back Home
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-screen bg-white">
            {/* Minimalist Reader Header */}
            <div className="flex items-center justify-between px-6 py-3 bg-slate-900 text-white shadow-md">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => navigate(-1)} 
                        className="p-2 hover:bg-slate-800 rounded-full transition-colors"
                        title="Back to Library"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-sm font-bold truncate max-w-[200px] md:max-w-md">
                            {title || "Technical Resource"}
                        </h1>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest">
                            Google Embedded Viewer • ISBN {id}
                        </p>
                    </div>
                </div>

                <div className="flex gap-2">
                    {/* Optional: Refresh button if iframe hangs */}
                    <button 
                        onClick={() => window.location.reload()}
                        className="p-2 hover:bg-slate-800 rounded-lg transition-all text-slate-400"
                    >
                        <RefreshCw size={16} />
                    </button>
                    
                    <a 
                        href={activeLink.replace('&output=embed', '')} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-2 text-xs bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg transition-all"
                    >
                        <ExternalLink size={14} />
                        <span className="hidden sm:inline">Open Full Version</span>
                    </a>
                </div>
            </div>

            {/* The Iframe Reader Section */}
            <div className="flex-grow w-full bg-slate-100 relative">
                <iframe
                    src={activeLink}
                    title={title}
                    className="w-full h-full border-none shadow-inner"
                    allow="fullscreen"
                    // IMPORTANT: Google Books requires scripts and same-origin to function
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
            </div>
        </div>
    );
}

export default Reader;