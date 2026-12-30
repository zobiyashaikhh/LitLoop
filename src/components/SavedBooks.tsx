import { Link } from "react-router-dom";
import { BookOpen, Search } from "lucide-react";

import BookCard from "./BookCard";
import type { Book } from "../types/book";

interface SavedBooksProps {
  storageKey: string;
  title: string;
  subtitle: string;
  emptyMessage: string;
}

function SavedBooks({
  storageKey,
  title,
  subtitle,
  emptyMessage,
}: SavedBooksProps) {
  const books: Book[] = JSON.parse(
    localStorage.getItem(storageKey) || "[]"
  );

  const removeBook = (book: Book) => {
    const updatedBooks = books.filter(
      (savedBook) => savedBook.key !== book.key
    );

    localStorage.setItem(storageKey, JSON.stringify(updatedBooks));
    window.location.reload();
  };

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
                onAddToWishlist={() => removeBook(book)}
                onAddToBookshelf={() => removeBook(book)}
              />
            </div>
          ))}
        </section>
      )}
    </main>
  );
}

export default SavedBooks;