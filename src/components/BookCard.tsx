import type { Book } from "../types/book";
import { getBookCover } from "../services/openLibrary";
import { Heart, Plus } from "lucide-react";
import "./BookCard.css";

interface BookCardProps {
  book: Book;
  onAddToWishlist: (book: Book) => void;
  onAddToBookshelf: (book: Book) => void;
}

function BookCard({
  book,
  onAddToWishlist,
  onAddToBookshelf,
}: BookCardProps) {
  const cover = getBookCover(book.cover_i);

  return (
    <article className="book-card">
      <div className="book-cover">
        <img
          src={cover}
          alt={`Cover of ${book.title}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = "/placeholder-book.svg";
          }}
        />

        <button
          className="book-action wishlist-action"
          onClick={() => onAddToWishlist(book)}
          aria-label={`Add ${book.title} to wishlist`}
        >
          <Heart size={17} />
        </button>
      </div>

      <div className="book-info">
        <h3>{book.title}</h3>

        <p className="book-author">
          {book.author_name?.[0] ?? "Unknown author"}
        </p>

        {book.first_publish_year && (
          <p className="book-year">
            First published: {book.first_publish_year}
          </p>
        )}

        <button
          className="add-bookshelf-button"
          onClick={() => onAddToBookshelf(book)}
        >
          <Plus size={15} />
          Add to bookshelf
        </button>
      </div>
    </article>
  );
}

export default BookCard;