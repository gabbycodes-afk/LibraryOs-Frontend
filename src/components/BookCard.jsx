import { useNavigate } from "react-router-dom";
import { BookOpen, Trash2, PlusCircle, Globe, ExternalLink } from "lucide-react";

function BookCard({ book, onDelete, onAdd, isSearchMode }) {
    const navigate = useNavigate();

    const formattedDate = book.created_at 
        ? new Date(book.created_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : null;

    // Logic to handle internal navigation to the Iframe Reader
    const handleReadInternal = () => {
        const bookId = book.google_book_id || book.isbn13 || book.id;
        if (book.web_reader_link) {
            navigate(`/reader/${bookId}`, { 
                state: { 
                    link: book.web_reader_link, 
                    title: book.title 
                } 
            });
        } else {
            alert("No digital reader link available for this book.");
        }
    };

    return (
        <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-200 overflow-hidden transition-all duration-300 flex flex-col h-full">
            
            {/* Book Cover Section */}
            <div className="aspect-[3/4] bg-slate-100 relative overflow-hidden">
                {book.image_url ? (
                    <img 
                        src={book.image_url} 
                        alt={book.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                        <BookOpen size={48} strokeWidth={1} />
                        <span className="text-xs mt-2 uppercase tracking-widest font-semibold">No Cover</span>
                    </div>
                )}
                
                {/* E-BOOK BADGE */}
                {(book.is_ebook || book.web_reader_link) && (
                    <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-md text-[10px] font-bold uppercase shadow-lg z-10 flex items-center gap-1">
                        <Globe size={12} /> E-Book
                    </div>
                )}

                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-blue-600 shadow-sm">
                    {book.category || "Technology"}
                </div>
            </div>

            {/* Content Section */}
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-slate-800 line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {book.title || "Untitled Book"}
                </h3>
                
                <p className="text-sm text-slate-500 font-medium mb-2 italic">
                    By {book.authors || "Technical Author"}
                </p>

                {isSearchMode && book.description && (
                    <p className="text-xs text-slate-400 line-clamp-2 mb-4">
                        {book.description}
                    </p>
                )}
                
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                        {/* Show "Added on" date for saved books, or "Preview" for search results */}
                        {!isSearchMode && formattedDate ? (
                            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-tighter">
                                Added {formattedDate}
                            </span>
                        ) : book.web_reader_link ? (
                            <button 
                                onClick={handleReadInternal}
                                className="text-[10px] font-bold text-blue-600 flex items-center gap-1 hover:text-blue-800 transition-colors"
                            >
                                <ExternalLink size={12} /> PREVIEW CONTENT
                            </button>
                        ) : null}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-2">
                        {isSearchMode ? (
                            <button 
                                onClick={() => onAdd(book)}
                                className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-all shadow-md shadow-blue-200 flex items-center gap-2 text-xs font-bold px-3"
                                title="Add to Library"
                            >
                                <PlusCircle size={18} />
                                <span>ADD</span>
                            </button>
                        ) : (
                            <>
                                <button 
                                    onClick={() => onDelete(book.id)}
                                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                    title="Delete Book"
                                >
                                    <Trash2 size={18} />
                                </button>

                                <button 
                                    onClick={handleReadInternal}
                                    className="bg-slate-800 hover:bg-black text-white p-3 rounded-xl transition-all shadow-md flex items-center gap-2 text-xs font-bold"
                                    title="Open Reader"
                                >
                                    <BookOpen size={18} />
                                    <span>READ</span>
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BookCard;