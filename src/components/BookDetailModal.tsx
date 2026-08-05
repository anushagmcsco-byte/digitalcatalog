import React, { useState, useEffect } from 'react';
import { Book, UserRating, ReadingStatus } from '../types';
import { RatingStars } from './RatingStars';
import { CATEGORY_DETAILS } from '../data/booksData';
import {
  X,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Calendar,
  Building2,
  FileCode,
  Layers,
  GraduationCap,
  MessageSquare,
  Send,
  CheckCircle,
  Sparkles,
  Share2,
  Check
} from 'lucide-react';

interface BookDetailModalProps {
  book: Book | null;
  userRating?: UserRating;
  readingStatus?: ReadingStatus;
  isFavorite?: boolean;
  onClose: () => void;
  onRateBook: (bookId: string, rating: number, reviewText?: string) => void;
  onUpdateStatus: (bookId: string, status: ReadingStatus) => void;
  onToggleFavorite: (bookId: string) => void;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  book,
  userRating,
  readingStatus = 'none',
  isFavorite = false,
  onClose,
  onRateBook,
  onUpdateStatus,
  onToggleFavorite
}) => {
  const [selectedRating, setSelectedRating] = useState<number>(userRating?.rating || 0);
  const [reviewText, setReviewText] = useState<string>(userRating?.reviewText || '');
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'toc' | 'review'>('details');

  useEffect(() => {
    if (userRating) {
      setSelectedRating(userRating.rating);
      setReviewText(userRating.reviewText || '');
    } else {
      setSelectedRating(0);
      setReviewText('');
    }
  }, [userRating, book]);

  if (!book) return null;

  const categoryDetail = CATEGORY_DETAILS[book.category];

  const handleSaveRating = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRating > 0) {
      onRateBook(book.id, selectedRating, reviewText);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${book.title} by ${book.author} - ISBN: ${book.isbn}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const totalRatings = userRating ? book.ratingsCount + 1 : book.ratingsCount;
  const currentAverage = userRating
    ? (book.averageRating * book.ratingsCount + userRating.rating) / totalRatings
    : book.averageRating;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div
        className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className={`relative p-6 bg-gradient-to-r ${book.coverGradient} text-white`}>
          <div className="flex items-start justify-between">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/30 backdrop-blur-md border border-white/20">
              {categoryDetail?.label || book.category}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
                title="Copy book info"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Share2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(book.id)}
                className={`p-2 rounded-full transition-colors ${
                  isFavorite ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-black/20 hover:bg-black/40 text-white'
                }`}
                title={isFavorite ? 'Remove from saved books' : 'Save to my list'}
              >
                {isFavorite ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="mt-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{book.title}</h2>
            <p className="text-sm font-medium opacity-90 mt-1">by {book.author}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-4 pt-3 border-t border-white/20 text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <span>Catalog Rating:</span>
              <RatingStars rating={currentAverage} ratingsCount={totalRatings} size="sm" showNumeric={true} />
            </div>
            {book.gradeLevel && (
              <span className="bg-white/20 px-2 py-0.5 rounded font-mono">{book.gradeLevel}</span>
            )}
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-6 gap-6 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('details')}
            className={`py-3.5 border-b-2 transition-colors ${
              activeTab === 'details'
                ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Overview & Details
          </button>
          <button
            onClick={() => setActiveTab('toc')}
            className={`py-3.5 border-b-2 transition-colors ${
              activeTab === 'toc'
                ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Table of Contents & Excerpt
          </button>
          <button
            onClick={() => setActiveTab('review')}
            className={`py-3.5 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'review'
                ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            My Rating & Review
            {userRating && <span className="w-2 h-2 rounded-full bg-amber-400" />}
          </button>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800 dark:text-slate-200">
          {activeTab === 'details' && (
            <>
              {/* Reading Status Selector */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  Your Reading Status
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      { id: 'none', label: 'Not Reading' },
                      { id: 'want_to_read', label: 'Want to Read' },
                      { id: 'reading', label: 'Currently Reading' },
                      { id: 'completed', label: 'Finished Reading' }
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.id}
                      onClick={() => onUpdateStatus(book.id, st.id)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all border ${
                        readingStatus === st.id
                          ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-xs'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                  Synopsis
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {book.description}
                </p>
              </div>

              {/* Key Book Specifications Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/60 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                    <Calendar className="w-3.5 h-3.5" /> Published
                  </div>
                  <span className="text-sm font-semibold">{book.publishedYear}</span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/60 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                    <BookOpen className="w-3.5 h-3.5" /> Length
                  </div>
                  <span className="text-sm font-semibold">{book.pages} pages</span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/60 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                    <Building2 className="w-3.5 h-3.5" /> Publisher
                  </div>
                  <span className="text-sm font-semibold truncate block">{book.publisher}</span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/60 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                    <FileCode className="w-3.5 h-3.5" /> ISBN
                  </div>
                  <span className="text-xs font-mono font-semibold">{book.isbn}</span>
                </div>
              </div>

              {/* Tags */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Keywords & Subject Tags
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {book.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md text-xs font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'toc' && (
            <div className="space-y-6">
              {book.tableOfContents && (
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-500" />
                    Table of Contents
                  </h3>
                  <div className="space-y-2">
                    {book.tableOfContents.map((chap, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg text-xs font-medium border border-slate-200/50 dark:border-slate-800 flex items-center gap-3"
                      >
                        <span className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-mono font-bold text-[11px]">
                          {idx + 1}
                        </span>
                        <span>{chap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {book.sampleExcerpt && (
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Sample Excerpt
                  </h3>
                  <blockquote className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border-l-4 border-amber-500 text-sm italic text-slate-700 dark:text-slate-300 leading-relaxed font-serif">
                    "{book.sampleExcerpt}"
                  </blockquote>
                </div>
              )}
            </div>
          )}

          {activeTab === 'review' && (
            <form onSubmit={handleSaveRating} className="space-y-5">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2">
                  Assign Star Rating (1 - 5 Stars)
                </label>
                <div className="flex items-center gap-3">
                  <RatingStars
                    rating={selectedRating}
                    size="lg"
                    interactive={true}
                    onRate={(val) => setSelectedRating(val)}
                  />
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {selectedRating > 0 ? `${selectedRating} of 5 Stars` : 'Tap stars to rate'}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Personal Review / Reader Notes (Optional)
                </label>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your thoughts on this book, key takeaways, or notes..."
                  rows={4}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                {userRating && (
                  <span className="text-xs text-slate-400">
                    Last updated: {new Date(userRating.updatedAt).toLocaleDateString()}
                  </span>
                )}

                <button
                  type="submit"
                  disabled={selectedRating === 0}
                  className={`ml-auto px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${
                    selectedRating > 0
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md cursor-pointer'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  {userRating ? 'Update Rating & Review' : 'Save Rating & Review'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
