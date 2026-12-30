export type ReadingStatus =
  | "want-to-read"
  | "currently-reading"
  | "finished";

export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  subject?: string[];
  isbn?: string[];
}

export interface SavedBook extends Book {
  readingStatus?: ReadingStatus;
  rating?: number;
}

export interface BookDetails {
  key: string;
  title: string;
  description?: string | {
    value: string;
  };
  covers?: number[];
  subjects?: string[];
  subject_places?: string[];
  subject_people?: string[];
  first_publish_date?: string;
}

export interface OpenLibraryResponse {
  docs: Book[];
  numFound: number;
}