import { useState } from "react";
import { Search, Sparkles } from "lucide-react";

import BookCard from "../components/BookCard";
import { searchBooks } from "../services/openLibrary";
import type { Book } from "../types/book";

import "./Discover.css";

function Discover() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const results = await searchBooks(searchQuery);
      setBooks(results);

      if (results.length === 0) {
        setError("No books found. Try another search.");
      }
    } catch {
      setError("Something went wrong while finding books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const saveBook = (book: Book, storageKey: string) => {
    const savedBooks: Book[] = JSON.parse(
      localStorage.getItem(storageKey) || "[]"
    );

    const alreadySaved = savedBooks.some(
      (savedBook) => savedBook.key === book.key
    );

    if (alreadySaved) {
      alert("This book is already in your collection!");
      return;
    }

    localStorage.setItem(
      storageKey,
      JSON.stringify([...savedBooks, book])
    );

    alert("Book added successfully!");
  };

  const genres = [
    "Fantasy",
    "Romance",
    "Mystery",
    "Science Fiction",
    "Historical Fiction",
    "Classics",
  ];

  return (
    <main className="discover-page">
      <section className="discover-header">
        <p className="discover-eyebrow">
          <Sparkles size={15} /> YOUR NEXT LITERARY OBSESSION
        </p>

        <h1>Find your next <em>favourite.</em></h1>

        <p>
          Somewhere between these pages is a story waiting for you.
        </p>

        <form
          className="discover-search"
          onSubmit={(event) => {
            event.preventDefault();
            handleSearch(query);
          }}
        >
          <Search size={20} />

          <input
            type="text"
            placeholder="Search books, authors or stories..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>
      </section>

      <section className="genre-section">
        <p>EXPLORE BY MOOD OR GENRE</p>

        <div className="genre-list">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => {
                setQuery(genre);
                handleSearch(genre);
              }}
            >
              {genre}
            </button>
          ))}
        </div>
      </section>

      <section className="discover-results">
        <h2>
          {books.length > 0 ? "Your discoveries" : "Ready to explore?"}
        </h2>

        {loading && <p className="discover-message">Finding your next read...</p>}

        {!loading && error && (
          <p className="discover-message">{error}</p>
        )}

        {!loading && books.length === 0 && !error && (
          <p className="discover-message">
            Search for a book, author or choose a genre above to begin.
          </p>
        )}

        <div className="discover-grid">
          {books.map((book) => (
            <BookCard
              key={book.key}
              book={book}
              onAddToWishlist={(selectedBook) =>
                saveBook(selectedBook, "litloop-wishlist")
              }
              onAddToBookshelf={(selectedBook) =>
                saveBook(selectedBook, "litloop-bookshelf")
              }
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Discover;