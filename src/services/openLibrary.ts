
import type {
  Book,
  BookDetails,
  OpenLibraryResponse,
} from "../types/book";

const API_URL = "https://openlibrary.org/search.json";

export async function searchBooks(
  query: string
): Promise<Book[]> {
  if (!query.trim()) {
    return [];
  }

  const params = new URLSearchParams({
    q: query,
    limit: "20",
    fields:
      "key,title,author_name,first_publish_year,cover_i,subject,isbn",
  });

  const response = await fetch(`${API_URL}?${params}`);

  if (!response.ok) {
    throw new Error("Unable to fetch books. Please try again.");
  }

  const data: OpenLibraryResponse = await response.json();

  return data.docs;
}

export function getBookCover(coverId?: number): string {
  if (!coverId) {
    return "/placeholder-book.svg";
  }

  return `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`;
}

export async function getBookDetails(
  bookKey: string
): Promise<BookDetails> {
  const response = await fetch(
    `https://openlibrary.org${bookKey}.json`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch book details.");
  }

  return response.json();
}