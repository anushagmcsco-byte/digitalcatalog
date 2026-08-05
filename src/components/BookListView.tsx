import React from 'react';
import { Book, UserRating, ReadingStatus } from '../types';
import { RatingStars } from './RatingStars';
import { CATEGORY_DETAILS } from '../data/booksData';
import { Bookmark, BookmarkCheck, CheckCircle2, Clock, BookOpen, Star } from 'lucide-react';

interface BookListViewProps {
  books: Book[];
  userRatings: Record<string, UserRating>;
  readingStatuses: Record<string, ReadingStatus>;
  favorites: Record<string, boolean>;
  onSelectBook: (book: Book) => void;
  onRateBook: (bookId: string, rating: number) => void;
  onToggleFavorite: (bookId: string) => void;
}

export const BookListView: React.FC<BookListViewProps> = ({
  books,
  userRatings,
  readingStatuses,
  favorites,
  onSelectBook,
  onRateBook,
  onToggleFavorite
}) => {
  return (
    <div className="space-y-3">
      {books.map((book) => {
        const uRating = userRatings[book.id];
        const rStatus = readingStatuses[book.id] || 'none';
        const isFav = !!favorites[book.id];
        const catDetail = CATEGORY_DETAILS[book.category];

        const totalRatings = uRating ? book.ratingsCount + 1 : book.ratingsCount;
        const currentAvg = uRating
          ? (book.averageRating * book.ratingsCount + uRating.rating) / totalRatings
          : book.averageRating;

        return (
          <div
            key={book.id}
            onClick={() => onSelectBook(book)}
            className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs hover:shadow-lg hover:border-amber-400/50 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4 flex-1">
              <div
                className={`w-16 h-20 shrink-0 rounded-xl bg-gradient-to-br ${book.coverGradient} flex items-center justify-center text-white shadow-sm font-bold text-xs p-1 text-center`}
              >
                {book.title.split(' ')[0]}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {catDetail?.label || book.category}
                  </span>
                  {book.subcategory && (
                    <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      • {book.subcategory}
                    </span>
                  )}
                  {book.gradeLevel && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      {book.gradeLevel}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-amber-500 transition-colors">
                  {book.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium">by {book.author}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 mt-1">
                  {book.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-6 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
              <div className="flex flex-col items-end gap-1">
                <RatingStars rating={currentAvg} ratingsCount={totalRatings} size="sm" />
                <div onClick={(e) => e.stopPropagation()} className="pt-0.5">
                  <RatingStars
                    rating={uRating?.rating || 0}
                    size="sm"
                    interactive={true}
                    showNumeric={false}
                    onRate={(r) => onRateBook(book.id, r)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(book.id);
                  }}
                  className={`p-2 rounded-xl transition-colors ${
                    isFav
                      ? 'bg-amber-400 text-slate-950 font-bold'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                  title={isFav ? 'Remove bookmark' : 'Bookmark book'}
                >
                  {isFav ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
