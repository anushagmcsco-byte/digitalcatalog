/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Book, BookCategory, FilterState, UserRating, ReadingStatus } from './types';
import { INITIAL_BOOKS, CATEGORY_DETAILS } from './data/booksData';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { BookCard } from './components/BookCard';
import { BookListView } from './components/BookListView';
import { BookDetailModal } from './components/BookDetailModal';
import { AdminAddBookModal } from './components/AdminAddBookModal';
import { Toast } from './components/Toast';
import {
  BookOpen,
  FilterX,
  Sparkles,
  Bookmark,
  Star,
  BookCheck,
  Search,
  BookMarked
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STORAGE_KEYS = {
  RATINGS: 'digital_book_catalog_ratings',
  STATUSES: 'digital_book_catalog_statuses',
  FAVORITES: 'digital_book_catalog_favorites',
  CUSTOM_BOOKS: 'digital_book_catalog_custom_books'
};

export default function App() {
  // --- Custom Admin Added Books ---
  const [customBooks, setCustomBooks] = useState<Book[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CUSTOM_BOOKS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Combined Books (Initial + Custom Admin Books)
  const allBooks = useMemo(() => {
    return [...customBooks, ...INITIAL_BOOKS];
  }, [customBooks]);

  // --- Persistent State from LocalStorage ---
  const [userRatings, setUserRatings] = useState<Record<string, UserRating>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RATINGS);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [readingStatuses, setReadingStatuses] = useState<Record<string, ReadingStatus>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STATUSES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [favorites, setFavorites] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // --- Filter & View State ---
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    searchQuery: '',
    minRating: 0,
    readingStatus: 'all',
    sortBy: 'rating_desc'
  });

  const [activeTabFilter, setActiveTabFilter] = useState<'all' | 'favorites' | 'rated' | 'want_to_read' | 'completed'>('all');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // --- Toast Notification State ---
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'rating' | 'favorite' } | null>(null);

  // --- Hotkey Feedback State ---
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_BOOKS, JSON.stringify(customBooks));
    } catch (e) {
      console.error(e);
    }
  }, [customBooks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RATINGS, JSON.stringify(userRatings));
    } catch (e) {
      console.error(e);
    }
  }, [userRatings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.STATUSES, JSON.stringify(readingStatuses));
    } catch (e) {
      console.error(e);
    }
  }, [readingStatuses]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  // --- Keyboard Shortcuts Global Listener ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input or textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable ||
        isAdminModalOpen
      ) {
        return;
      }

      const key = e.key;

      // Hotkey Category Switching: 1=School, 2=Fiction, 3=Non-Fiction, 4=Reference, 0=All
      if (key === '1') {
        e.preventDefault();
        setFilters((prev) => ({ ...prev, category: 'school' }));
        triggerKeyFeedback('1');
      } else if (key === '2') {
        e.preventDefault();
        setFilters((prev) => ({ ...prev, category: 'fiction' }));
        triggerKeyFeedback('2');
      } else if (key === '3') {
        e.preventDefault();
        setFilters((prev) => ({ ...prev, category: 'non-fiction' }));
        triggerKeyFeedback('3');
      } else if (key === '4') {
        e.preventDefault();
        setFilters((prev) => ({ ...prev, category: 'reference' }));
        triggerKeyFeedback('4');
      } else if (key === '0') {
        e.preventDefault();
        setFilters((prev) => ({ ...prev, category: 'all' }));
        triggerKeyFeedback('0');
      } else if (key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (key === 'Escape') {
        if (selectedBook) {
          setSelectedBook(null);
        } else if (filters.searchQuery) {
          setFilters((prev) => ({ ...prev, searchQuery: '' }));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedBook, filters.searchQuery, isAdminModalOpen]);

  const triggerKeyFeedback = (key: string) => {
    setPressedKey(key);
    setTimeout(() => setPressedKey(null), 1200);
  };

  const showToast = (message: string, type: 'success' | 'rating' | 'favorite' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // --- Admin Add Book Handler ---
  const handleAddBook = (newBook: Book) => {
    setCustomBooks((prev) => [newBook, ...prev]);

    // Switch to target category page
    setFilters((prev) => ({
      ...prev,
      category: newBook.category,
      searchQuery: ''
    }));
    setActiveTabFilter('all');
    setIsAdminModalOpen(false);

    const catLabel = CATEGORY_DETAILS[newBook.category]?.label || newBook.category;
    showToast(`Added "${newBook.title}" to ${catLabel} page!`, 'success');
  };

  // --- Actions ---
  const handleRateBook = (bookId: string, rating: number, reviewText?: string) => {
    const targetBook = allBooks.find((b) => b.id === bookId);
    const existing = userRatings[bookId];

    const updatedRating: UserRating = {
      rating,
      reviewText: reviewText !== undefined ? reviewText : existing?.reviewText,
      updatedAt: new Date().toISOString()
    };

    setUserRatings((prev) => ({
      ...prev,
      [bookId]: updatedRating
    }));

    showToast(
      `Rated "${targetBook?.title || 'Book'}" ${rating} out of 5 stars!`,
      'rating'
    );
  };

  const handleUpdateReadingStatus = (bookId: string, status: ReadingStatus) => {
    setReadingStatuses((prev) => ({
      ...prev,
      [bookId]: status
    }));
    const targetBook = allBooks.find((b) => b.id === bookId);
    const label = status === 'want_to_read' ? 'Want to Read' : status === 'completed' ? 'Finished' : status === 'reading' ? 'Currently Reading' : 'Removed status';
    showToast(`Updated "${targetBook?.title || 'Book'}" to ${label}`);
  };

  const handleToggleFavorite = (bookId: string) => {
    const isFav = !favorites[bookId];
    setFavorites((prev) => ({
      ...prev,
      [bookId]: isFav
    }));
    const targetBook = allBooks.find((b) => b.id === bookId);
    showToast(
      isFav ? `Added "${targetBook?.title}" to Reading List` : `Removed "${targetBook?.title}" from list`,
      'favorite'
    );
  };

  const handleUpdateFilters = (updates: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  };

  const handleResetFilters = () => {
    setFilters({
      category: 'all',
      searchQuery: '',
      minRating: 0,
      readingStatus: 'all',
      sortBy: 'rating_desc'
    });
    setActiveTabFilter('all');
  };

  // --- Category Counts Computation ---
  const categoryCounts = useMemo(() => {
    const counts: Record<BookCategory, number> = {
      all: allBooks.length,
      school: 0,
      fiction: 0,
      'non-fiction': 0,
      reference: 0
    };

    allBooks.forEach((book) => {
      if (counts[book.category] !== undefined) {
        counts[book.category]++;
      }
    });

    return counts;
  }, [allBooks]);

  // --- Filter & Sort Engine ---
  const filteredBooks = useMemo(() => {
    return allBooks.filter((book) => {
      // 1. Category Filter
      if (filters.category !== 'all' && book.category !== filters.category) {
        return false;
      }

      // 2. Search Query Filter
      if (filters.searchQuery.trim() !== '') {
        const query = filters.searchQuery.toLowerCase().trim();
        const matchTitle = book.title.toLowerCase().includes(query);
        const matchAuthor = book.author.toLowerCase().includes(query);
        const matchSubcategory = book.subcategory?.toLowerCase().includes(query) || false;
        const matchDescription = book.description.toLowerCase().includes(query);
        const matchIsbn = book.isbn.includes(query);
        const matchTags = book.tags.some((t) => t.toLowerCase().includes(query));

        if (
          !matchTitle &&
          !matchAuthor &&
          !matchSubcategory &&
          !matchDescription &&
          !matchIsbn &&
          !matchTags
        ) {
          return false;
        }
      }

      // 3. User / Combined Minimum Rating Filter
      const uRating = userRatings[book.id];
      const totalRatings = uRating ? book.ratingsCount + 1 : book.ratingsCount;
      const combinedRating = uRating
        ? (book.averageRating * book.ratingsCount + uRating.rating) / totalRatings
        : book.averageRating;

      if (filters.minRating > 0 && combinedRating < filters.minRating) {
        return false;
      }

      // 4. Reading / Favorites Tab Filter
      if (activeTabFilter === 'favorites' && !favorites[book.id]) {
        return false;
      }
      if (activeTabFilter === 'rated' && !userRatings[book.id]) {
        return false;
      }
      if (activeTabFilter === 'want_to_read' && readingStatuses[book.id] !== 'want_to_read') {
        return false;
      }
      if (activeTabFilter === 'completed' && readingStatuses[book.id] !== 'completed') {
        return false;
      }

      return true;
    }).sort((a, b) => {
      const uRatingA = userRatings[a.id];
      const avgA = uRatingA
        ? (a.averageRating * a.ratingsCount + uRatingA.rating) / (a.ratingsCount + 1)
        : a.averageRating;

      const uRatingB = userRatings[b.id];
      const avgB = uRatingB
        ? (b.averageRating * b.ratingsCount + uRatingB.rating) / (b.ratingsCount + 1)
        : b.averageRating;

      if (filters.sortBy === 'rating_desc') {
        return avgB - avgA;
      }
      if (filters.sortBy === 'reviews_desc') {
        const countA = uRatingA ? a.ratingsCount + 1 : a.ratingsCount;
        const countB = uRatingB ? b.ratingsCount + 1 : b.ratingsCount;
        return countB - countA;
      }
      if (filters.sortBy === 'title_asc') {
        return a.title.localeCompare(b.title);
      }
      if (filters.sortBy === 'year_desc') {
        return b.publishedYear - a.publishedYear;
      }

      return 0;
    });
  }, [allBooks, filters, userRatings, favorites, readingStatuses, activeTabFilter]);

  const totalUserRatedCount = Object.keys(userRatings).length;
  const totalFavoritesCount = Object.values(favorites).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      {/* Header Bar */}
      <Header
        filters={filters}
        onUpdateFilters={handleUpdateFilters}
        onResetFilters={handleResetFilters}
        totalCatalogCount={allBooks.length}
        userRatedCount={totalUserRatedCount}
        favoritesCount={totalFavoritesCount}
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
        searchInputRef={searchInputRef}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Category Hotkey Bar */}
        <CategoryNav
          activeCategory={filters.category}
          onSelectCategory={(cat) => handleUpdateFilters({ category: cat })}
          categoryCounts={categoryCounts}
          pressedKey={pressedKey}
        />

        {/* Reading List Tabs Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
            {[
              { id: 'all', label: 'All Catalog', icon: BookOpen },
              { id: 'favorites', label: `Saved (${totalFavoritesCount})`, icon: Bookmark },
              { id: 'rated', label: `My Rated (${totalUserRatedCount})`, icon: Star },
              {
                id: 'want_to_read',
                label: 'Want to Read',
                icon: BookMarked
              },
              { id: 'completed', label: 'Finished', icon: BookCheck }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTabFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabFilter(tab.id as any)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-xs font-bold'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Filter Indicators & Clear button */}
          {(filters.category !== 'all' || filters.searchQuery || filters.minRating > 0 || activeTabFilter !== 'all') && (
            <button
              onClick={handleResetFilters}
              className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <FilterX className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          )}
        </div>

        {/* Active Category Header Banner */}
        <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <span>{CATEGORY_DETAILS[filters.category]?.label || 'Books'}</span>
              <span className="text-xs font-normal text-slate-400">
                ({filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'} found)
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {filters.searchQuery ? (
                <span>Filtering by search: "<strong>{filters.searchQuery}</strong>"</span>
              ) : (
                CATEGORY_DETAILS[filters.category]?.description
              )}
            </p>
          </div>

          <div className="hidden sm:block text-right">
            <span className="text-xs text-slate-400">Hotkey Shortcut:</span>
            <div className="text-xs font-mono font-bold text-amber-500">
              [ {CATEGORY_DETAILS[filters.category]?.key} ]
            </div>
          </div>
        </div>

        {/* Books Grid / List */}
        {filteredBooks.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  userRating={userRatings[book.id]}
                  readingStatus={readingStatuses[book.id]}
                  isFavorite={!!favorites[book.id]}
                  onSelectBook={(b) => setSelectedBook(b)}
                  onRateBook={handleRateBook}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          ) : (
            <BookListView
              books={filteredBooks}
              userRatings={userRatings}
              readingStatuses={readingStatuses}
              favorites={favorites}
              onSelectBook={(b) => setSelectedBook(b)}
              onRateBook={handleRateBook}
              onToggleFavorite={handleToggleFavorite}
            />
          )
        ) : (
          /* Empty Search / Category Results State */
          <div className="text-center py-16 px-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs max-w-md mx-auto">
            <div className="p-4 rounded-full bg-amber-500/10 text-amber-500 w-16 h-16 mx-auto flex items-center justify-center mb-3">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">
              No books found
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              We couldn't find any books matching your current category or search criteria. Try clearing search or pressing key <kbd className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono">0</kbd> for All Books.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-amber-400 transition-colors cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </main>

      {/* Book Detail Modal */}
      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          userRating={userRatings[selectedBook.id]}
          readingStatus={readingStatuses[selectedBook.id]}
          isFavorite={!!favorites[selectedBook.id]}
          onClose={() => setSelectedBook(null)}
          onRateBook={(bookId, rating, reviewText) => {
            handleRateBook(bookId, rating, reviewText);
          }}
          onUpdateStatus={handleUpdateReadingStatus}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {/* Admin Add Book Modal */}
      {isAdminModalOpen && (
        <AdminAddBookModal
          onClose={() => setIsAdminModalOpen(false)}
          onAddBook={handleAddBook}
          defaultCategory={filters.category}
        />
      )}

      {/* Toast Notification */}
      <Toast
        message={toast?.message || null}
        type={toast?.type}
        onClose={() => setToast(null)}
      />
    </div>
  );
}
