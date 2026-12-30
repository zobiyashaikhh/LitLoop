
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";

import {
  getBookDetails,
  getBookCover,
} from "../services/openLibrary";

import type { BookDetails as BookDetailsType } from "../types/book";

import "./BookDetails.css";

function BookDetails() {
  const [searchParams] = useSearchParams();
  const bookKey = searchParams.get("key");

  const [book, setBook] = useState<BookDetailsType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBookDetails() {
      if (!bookKey) {
        setError("Book information could not be found.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await getBookDetails(bookKey);
        setBook(data);
      } catch {
        setError("Unable to load book details. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadBookDetails();
  }, [bookKey]);

  const description =
    typeof book?.description === "string"
      ? book.description
      : book?.description?.value;

  const cover = getBookCover(book?.covers?.[0]);

  if (loading) {
    return (
      <main className="book-details-page">
        <p className="book-details-message">Opening your book...</p>
      </main>
    );
  }

  if (error || !book) {
    return (
      <main className="book-details-page">
        <p className="book-details-message">
          {error || "Book not found."}
        </p>

        <Link to="/discover" className="back-to-discover">
          <ArrowLeft size={16} />
          Back to Discover
        </Link>
      </main>
    );
  }

  return (
    <main className="book-details-page">
      <Link to="/discover" className="back-to-discover">
        <ArrowLeft size={16} />
        Back to Discover
      </Link>

      <section className="book-details-content">
        <div className="book-details-cover">
          <img
            src={cover}
            alt={`Cover of ${book.title}`}
            onError={(event) => {
              event.currentTarget.src = "/placeholder-book.svg";
            }}
          />
        </div>

        <div className="book-details-information">
          <span className="eyebrow">A little literary discovery</span>

          <h1>{book.title}</h1>

          {book.first_publish_date && (
            <p className="book-publication-date">
              First published: {book.first_publish_date}
            </p>
          )}

          <div className="book-description">
            <h2>About this book</h2>

            <p>
              {description || "No description is available for this book yet."}
            </p>
          </div>

          {book.subjects && book.subjects.length > 0 && (
            <div className="book-subjects">
              <h2>Subjects</h2>

              <div className="book-subject-list">
                {book.subjects.slice(0, 10).map((subject) => (
                  <span key={subject}>{subject}</span>
                ))}
              </div>
            </div>
          )}

          <div className="book-details-note">
            <BookOpen size={18} />
            <span>A story waiting to be discovered.</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default BookDetails;