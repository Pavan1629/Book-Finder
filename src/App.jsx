import React, { useState } from "react";

export default function BookFinder() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    const res = await fetch(
      `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&fields=title,author_name,first_publish_year,cover_i,key`
    );
    const data = await res.json();
    setBooks(data.docs || []);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">📚 Book Finder</h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search books by title..."
          className="w-1/2 p-2 rounded-l-xl border border-gray-400"
        />
        <button
          onClick={searchBooks}
          className="bg-blue-600 text-white px-4 py-2 rounded-r-xl hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {/* Loading State */}
      {loading && <p className="text-center">Loading...</p>}

      {/* Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book.key}
            className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center"
          >
            {/* Book Cover */}
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
                className="h-48 mb-3 rounded"
              />
            ) : (
              <div className="h-48 w-32 bg-gray-300 flex items-center justify-center text-gray-600">
                No Cover
              </div>
            )}

            {/* Book Info */}
            <h2 className="font-semibold text-lg text-center">{book.title}</h2>
            <p className="text-sm text-gray-600">
              {book.author_name?.join(", ") || "Unknown Author"}
            </p>
            <p className="text-sm text-gray-500">
              {book.first_publish_year || "N/A"}
            </p>

            {/* View Details */}
            <a
              href={`https://openlibrary.org${book.key}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 text-blue-600 hover:underline"
            >
              View Details
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
