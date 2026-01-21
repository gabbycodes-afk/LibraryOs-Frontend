import { useState, useEffect } from "react";
import api from "../api";
import BookGrid from "../components/BookGrid";
import Loader from "../components/Loader";
import { PlusCircle, Library, ArrowLeft } from "lucide-react";

function Home({ books: searchResults, onSearch }) {
    const [myCollection, setMyCollection] = useState([]);
    const [loading, setLoading] = useState(true);

    const getMyCollection = async () => {
        try {
            const res = await api.get("/api/books/");
            setMyCollection(res.data);
        } catch (err) {
            console.error("Failed to fetch collection:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getMyCollection();
    }, []);

    // 1. FIX: Return to home library view
    const handleBackToLibrary = () => {
        if (onSearch) {
            onSearch(null); // Clears the searchResults state in App.jsx
        }
    };

    // 2. FIX: Make "Add New Book" focus the search bar
    const handleAddNewClick = () => {
        const searchInput = document.querySelector('input[type="text"]');
        if (searchInput) {
            searchInput.focus();
            searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    const handleAddBook = async (bookData) => {
        try {
            await api.post("/api/books/", {
                google_book_id: bookData.google_book_id,
                title: bookData.title,
                authors: bookData.authors,
                description: bookData.description,
                image_url: bookData.image_url,
                preview_link: bookData.preview_link,
                category: bookData.category,
                is_ebook: bookData.is_ebook,
                web_reader_link: bookData.web_reader_link 
            });
            alert("Success! Added to your tech library.");
            getMyCollection(); 
        } catch (err) {
            alert(err.response?.data?.detail || "Failed to add book");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to remove this book?")) return;
        try {
            await api.delete(`/api/books/${id}/`);
            getMyCollection();
        } catch (err) {
            alert("Failed to delete book");
        }
    };

    const isSearching = searchResults && searchResults.length > 0;
    const displayBooks = isSearching ? searchResults : myCollection;

    return (
        <div className="min-h-screen bg-slate-50 pt-16">
            <main className="max-w-7xl mx-auto px-6 py-10">
                
                {/* 3. NEW: Back to Library Button (Search Mode Only) */}
                {isSearching && (
                    <button 
                        onClick={handleBackToLibrary}
                        className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold transition-all hover:-translate-x-1"
                    >
                        <ArrowLeft size={20} />
                        <span>Back to My Library</span>
                    </button>
                )}

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200 text-white">
                            <Library size={28} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                                {isSearching ? "Search Results" : "My Tech Library"}
                            </h1>
                            <p className="text-slate-500 mt-1 font-medium">
                                {isSearching 
                                    ? `Discovered ${searchResults.length} digital resources.` 
                                    : `You have ${myCollection.length} resources in your digital vault.`}
                            </p>
                        </div>
                    </div>

                    {!isSearching && (
                        <button 
                            onClick={handleAddNewClick}
                            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95"
                        >
                            <PlusCircle size={20} />
                            Add New Book
                        </button>
                    )}
                </div>

                {/* Main Content Area */}
                {loading && !isSearching ? (
                    <div className="flex justify-center py-20">
                        <Loader /> 
                    </div>
                ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {displayBooks.length > 0 ? (
                            <BookGrid 
                                books={displayBooks} 
                                onDelete={isSearching ? null : handleDelete} 
                                onAdd={handleAddBook} 
                                isSearchMode={isSearching} 
                            />
                        ) : (
                            <div className="text-center py-32 border-2 border-dashed border-slate-200 rounded-[3rem] bg-white/50">
                                <div className="inline-flex p-4 bg-slate-100 rounded-full text-slate-400 mb-4">
                                    <Library size={40} strokeWidth={1} />
                                </div>
                                <h2 className="text-xl font-bold text-slate-800">
                                    {isSearching ? "No tech books found" : "Your library is empty"}
                                </h2>
                                <p className="text-slate-500 mt-2 max-w-xs mx-auto">
                                    {isSearching 
                                        ? "Try searching for specific languages like 'Python' or 'React'." 
                                        : "Start building your developer library by searching above."}
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Home;