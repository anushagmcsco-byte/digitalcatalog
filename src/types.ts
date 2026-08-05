export type BookCategory = 'all' | 'school' | 'fiction' | 'non-fiction' | 'reference';

export type ReadingStatus = 'none' | 'want_to_read' | 'reading' | 'completed';

export interface UserRating {
  rating: number; // 1 to 5
  reviewText?: string;
  updatedAt: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  subcategory?: string;
  description: string;
  coverGradient: string; // CSS gradient class for stylized cover
  coverIcon: string; // Lucide icon name
  coverImage?: string; // Optional direct image link
  publishedYear: number;
  publisher: string;
  isbn: string;
  pages: number;
  tags: string[];
  averageRating: number; // base initial average rating
  ratingsCount: number; // base initial ratings count
  gradeLevel?: string; // for school books (e.g. "Grades 9-12", "Undergraduate")
  tableOfContents?: string[];
  sampleExcerpt?: string;
}

export type SortOption = 'rating_desc' | 'rating_asc' | 'title_asc' | 'year_desc' | 'reviews_desc';

export interface FilterState {
  category: BookCategory;
  searchQuery: string;
  minRating: number;
  readingStatus: ReadingStatus | 'all';
  sortBy: SortOption;
}
