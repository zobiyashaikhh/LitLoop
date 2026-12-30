export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  subject?: string[];
  isbn?: string[];
}

export interface OpenLibraryResponse {
  docs: Book[];
  numFound: number;
}