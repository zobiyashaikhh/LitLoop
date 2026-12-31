import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Search, ChevronDown, ChevronUp, X } from "lucide-react";

import BookCard from "./BookCard";
import { getBookCover } from "../services/openLibrary";
import type { SavedBook, ReadingStatus } from "../types/book";

import "./SavedBooks.css";

interface SavedBooksProps {
  storageKey: string;
  title: string;
  subtitle: string;
  emptyMessage: string;
}

interface ShelfSectionProps {
  title: string;
  books: SavedBook[];
  emptyText: string;
  onRemove: (book: SavedBook) => void;
}

function ShelfSection({
  title,
  books,
  emptyText,
  onRemove,
}: ShelfSectionProps) {
  const [showList, setShowList] = useState(false);

  return (
    <section className="wooden-shelf-section">
      <div className="shelf-heading">
        <div>
          <h2>{title}</h2>
          <span>{books.length} {books.length === 1 ? "book" : "books"}</span>
        </div>

        <button
          className="shelf-list-toggle"
          type="button"
          onClick={() => setShowList(!showList)}
          aria-expanded={showList}
        >
          {showList ? "Hide list" : "View list"}
          {showList ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      <div className="wooden-shelf">
        {books.length === 0 ? (
          <p className="empty-shelf-message">{emptyText}</p>
        ) : (
          <div className="shelf-books">
            {books.map((book) => (
              <div className="shelf-book" key={book.key}>
                <Link
                  to={`/book?key=${encodeURIComponent(book.key)}`}
                  className="shelf-book-link"
                  title={book.title}
                >
                  {book.cover_i ? (
                    <img
                      src={getBookCover(book.cover_i)}
                      alt={book.title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="shelf-book-placeholder">
                      <BookOpen size={24} />
                      <span>{book.title}</span>
                    </div>
                  )}
                </Link>

                <button
                  type="button"
                  className="remove-shelf-book"
                  onClick={() => onRemove(book)}
                  aria-label={`Remove ${book.title}`}
                  title="Remove book"
                >
                  <X size={13} />
                </button>

                <span className="shelf-book-title">
                  {book.title}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {showList && books.length > 0 && (
        <div className="shelf-book-list">
          {books.map((book, index) => (
            <Link
              key={book.key}
              to={`/book?key=${encodeURIComponent(book.key)}`}
            >
              <span>{index + 1}.</span>
              {book.title}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

function SavedBooks({
  storageKey,
  title,
  subtitle,
  emptyMessage,
}: SavedBooksProps) {
  const [books, setBooks] = useState<SavedBook[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "[]");
    } catch {
      return [];
    }
  });

  const isBookshelf = storageKey === "litloop-bookshelf";

  const removeBook = (book: SavedBook) => {
    const updatedBooks = books.filter(
      (savedBook) => savedBook.key !== book.key
    );

    setBooks(updatedBooks);
    localStorage.setItem(storageKey, JSON.stringify(updatedBooks));
  };

  const getBooksByStatus = (status: ReadingStatus) =>
    books.filter(
      (book) => (book.readingStatus || "want-to-read") === status
    );

  if (isBookshelf) {
    return (
      <main className="saved-books-page bookshelf-page">
        <header className="saved-books-header">
          <BookOpen size={30} />
          <h1>{title}</h1>
          <p>{subtitle}</p>
          <span className="bookshelf-total">
            {books.length} {books.length === 1 ? "story" : "stories"} collected
          </span>
        </header>

        {books.length === 0 ? (
          <section className="saved-books-empty">
            <Search size={35} />
            <h2>Your collection is waiting.</h2>
            <p>{emptyMessage}</p>
            <Link to="/discover">Explore books</Link>
          </section>
        ) : (
          <div className="bookshelf-collection">
            <ShelfSection
              title="Want to Read"
              books={getBooksByStatus("want-to-read")}
              emptyText="Your next literary adventure will live here."
              onRemove={removeBook}
            />

            <ShelfSection
              title="Currently Reading"
              books={getBooksByStatus("currently-reading")}
              emptyText="A little space for the story you're reading."
              onRemove={removeBook}
            />

            <ShelfSection
              title="Finished"
              books={getBooksByStatus("finished")}
              emptyText="Your finished stories will find a home here."
              onRemove={removeBook}
            />
          </div>
        )}
      </main>
    );
  }

  return (
    <main className="saved-books-page">
      <section className="saved-books-header">
        <BookOpen size={28} />
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </section>

      {books.length === 0 ? (
        <section className="saved-books-empty">
          <Search size={35} />
          <h2>Your collection is waiting.</h2>
          <p>{emptyMessage}</p>
          <Link to="/discover">Explore books</Link>
        </section>
      ) : (
        <section className="saved-books-grid">
          {books.map((book) => (
            <div key={book.key} className="saved-book-item">
              <BookCard
                book={book}
                onAddToWishlist={removeBook}
                onAddToBookshelf={removeBook}
              />
            </div>
          ))}
        </section>
      )}
    </main>
  );
}

export default SavedBooks;