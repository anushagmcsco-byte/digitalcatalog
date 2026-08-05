import React from 'react';
import { Book, UserRating, ReadingStatus } from '../types';
import { RatingStars } from './RatingStars';
import { CATEGORY_DETAILS } from '../data/booksData';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  BookOpen,
  Clock,
  Sparkles,
  Atom,
  Binary,
  Landmark,
  FlaskConical,
  Dna,
  TrendingUp,
  Feather,
  Eye,
  Compass,
  HeartHandshake,
  Globe,
  Zap,
  Brain,
  GraduationCap,
  Telescope,
  BookCheck,
  Map,
  FileText,
  Stethoscope,
  BookOpenCheck,
  Code2
} from 'lucide-react';

interface BookCardProps {
  book: Book;
  userRating?: UserRating;
  readingStatus?: ReadingStatus;
  isFavorite?: boolean;
  onSelectBook: (book: Book) => void;
  onRateBook: (bookId: string, rating: number) => void;
  onToggleFavorite: (bookId: string) => void;
}

const ICON_COMPONENTS: Record<string, React.ElementType> = {
  Atom,
  Binary,
  Landmark,
  FlaskConical,
  Dna,
  TrendingUp,
  Feather,
  Eye,
  Compass,
  Sparkles,
  HeartHandshake,
  BookOpen,
  Globe,
  Zap,
  Brain,
  GraduationCap,
  Telescope,
  BookCheck,
  Map,
  FileText,
  Stethoscope,
  BookOpenCheck,
  Code2
};

export const BookCard: React.FC<BookCardProps> = ({
  book,
  userRating,
  readingStatus = 'none',
  isFavorite = false,
  onSelectBook,
  onRateBook,
  onToggleFavorite
}) => {
  const IconComponent = ICON_COMPONENTS[book.coverIcon] || BookOpen;
  const categoryDetail = CATEGORY_DETAILS[book.category];

  // Recalculate combined rating if user has rated this book
  const totalRatings = userRating ? book.ratingsCount + 1 : book.ratingsCount;
  const averageRating = userRating
    ? (book.averageRating * book.ratingsCount + userRating.rating) / totalRatings
    : book.averageRating;

  return (
    <div
      onClick={() => onSelectBook(book)}
      className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:border-amber-400/50 transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Dynamic Stylized Cover Banner */}
      <div
        className={`relative h-44 bg-gradient-to-br ${book.coverGradient} p-4 flex flex-col justify-between overflow-hidden`}
      >
        {/* Decorative background geometric accents */}
        <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 backdrop-blur-xs pointer-events-none group-hover:scale-125 transition-transform duration-500" />
        <div className="absolute -left-10 -top-10 w-28 h-28 rounded-full bg-black/10 pointer-events-none" />

        {/* Top bar over cover */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-950/40 text-white backdrop-blur-md border border-white/20">
            {categoryDetail?.label || book.category}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(book.id);
            }}
            className={`p-2 rounded-full backdrop-blur-md transition-all ${
              isFavorite
                ? 'bg-amber-400 text-slate-950 shadow-md scale-110'
                : 'bg-slate-950/30 text-white hover:bg-slate-950/60'
            }`}
            title={isFavorite ? 'Remove from saved books' : 'Save to my reading list'}
          >
            {isFavorite ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>

        {/* Cover Icon & Subject */}
        <div className="relative z-10 flex items-end justify-between">
          <div className="p-3 bg-white/15 backdrop-blur-md rounded-xl text-white border border-white/20 group-hover:scale-110 transition-transform duration-300">
            <IconComponent className="w-7 h-7" />
          </div>

          {book.gradeLevel && (
            <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-md bg-white/20 text-white backdrop-blur-xs">
              {book.gradeLevel}
            </span>
          )}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Subcategory / Tag */}
          {book.subcategory && (
            <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">
              {book.subcategory}
            </p>
          )}

          {/* Title */}
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 line-clamp-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
            {book.title}
          </h3>

          {/* Author */}
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2.5">
            by {book.author}
          </p>

          {/* Description Excerpt */}
          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-3">
            {book.description}
          </p>
        </div>

        {/* Rating & User Rating Footer */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
          {/* Average Catalog Rating */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Avg Rating</span>
            <RatingStars
              rating={averageRating}
              ratingsCount={totalRatings}
              size="sm"
              interactive={false}
            />
          </div>

          {/* Quick User Rating Action */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/50"
          >
            <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
              {userRating ? 'Your Rating:' : 'Rate this book:'}
            </span>
            <RatingStars
              rating={userRating?.rating || 0}
              size="sm"
              interactive={true}
              showNumeric={false}
              onRate={(newRating) => onRateBook(book.id, newRating)}
            />
          </div>

          {/* Reading Status Pill if set */}
          {readingStatus !== 'none' && (
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 pt-1">
              {readingStatus === 'completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
              {readingStatus === 'reading' && <BookOpen className="w-3.5 h-3.5" />}
              {readingStatus === 'want_to_read' && <Clock className="w-3.5 h-3.5" />}
              <span className="capitalize">
                {readingStatus === 'want_to_read' ? 'Want to Read' : readingStatus}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
