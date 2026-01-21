import BookCard from "./BookCard";

function BookGrid({ books = [], onDelete, onAdd, isSearchMode }) {
    
    // 1. Added a check for 'books' existence to prevent .length error
    if (!books || books.length === 0) {
        return (
            <div className="text-center py-24 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
                    {isSearchMode ? "No results found" : "Empty Collection"}
                </p>
                <p className="text-slate-500 mt-2 font-medium">
                    {isSearchMode 
                        ? "Try adjusting your search terms or filters." 
                        : "Start building your library by searching for books!"}
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {books.map((book, index) => {
                // 2. FIXED KEY: Never use Math.random(). 
                // We prioritize the Database ID, then Google ID, then the index as a last resort.
                const uniqueKey = book.id || book.google_book_id || `book-idx-${index}`;
                
                return (
                    <BookCard 
                        key={uniqueKey} 
                        book={book} 
                        onDelete={onDelete} 
                        onAdd={onAdd}
                        isSearchMode={isSearchMode}
                    />
                );
            })}
        </div>
    );
}

export default BookGrid;