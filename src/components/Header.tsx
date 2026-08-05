import React, { useRef, useEffect } from 'react';
import { FilterState, SortOption, BookCategory } from '../types';
import { HotkeyBadge } from './HotkeyBadge';
import {
  BookOpenCheck,
  Search,
  X,
  Star,
  Bookmark,
  SlidersHorizontal,
  RotateCcw,
  LayoutGrid,
  List,
  PlusCircle,
  ShieldCheck
} from 'lucide-react';

interface HeaderProps {
  filters: FilterState;
  onUpdateFilters: (updates: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalCatalogCount: number;
  userRatedCount: number;
  favoritesCount: number;
  viewMode: 'grid' | 'list';
  onToggleViewMode: (mode: 'grid' | 'list') => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  filters,
  onUpdateFilters,
  onResetFilters,
  totalCatalogCount,
  userRatedCount,
  favoritesCount,
  viewMode,
  onToggleViewMode,
  searchInputRef,
  onOpenAdmin
}) => {
  return (
    <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        {/* Top Brand Bar & Quick Stats */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 shadow-md">
              <BookOpenCheck className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight flex items-center gap-2">
                Digital Book Catalog
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Instant Category Hotkeys & Full User Rating System
              </p>
            </div>
          </div>

          {/* Catalog Metrics Pill Counters & Admin Button */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Catalog: <strong>{totalCatalogCount}</strong></span>
            </div>

            <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>Rated: <strong>{userRatedCount}</strong></span>
            </div>

            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved: <strong>{favoritesCount}</strong></span>
            </div>

            <button
              onClick={onOpenAdmin}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer ml-1 active:scale-95"
              title="Open Admin Panel to add new books into categories"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Admin: Add Book</span>
            </button>
          </div>
        </div>

        {/* Search Bar & Primary Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          {/* Main Search Input */}
          <div className="lg:col-span-6 relative">
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={filters.searchQuery}
                onChange={(e) => onUpdateFilters({ searchQuery: e.target.value })}
                placeholder="Search by title, author, subject, tags, or ISBN... (Press '/' to search)"
                className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
              />
              {filters.searchQuery ? (
                <button
                  onClick={() => onUpdateFilters({ searchQuery: '' })}
                  className="absolute right-3 p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <div className="absolute right-3 pointer-events-none">
                  <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-900 text-slate-500 rounded border border-slate-300 dark:border-slate-700">
                    /
                  </kbd>
                </div>
              )}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="lg:col-span-3 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={filters.minRating}
              onChange={(e) => onUpdateFilters({ minRating: Number(e.target.value) })}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-amber-500 cursor-pointer"
            >
              <option value={0}>All Ratings (Any Stars)</option>
              <option value={4.5}>4.5+ Stars Outstanding</option>
              <option value={4.0}>4.0+ Stars Highly Rated</option>
              <option value={3.5}>3.5+ Stars</option>
            </select>
          </div>

          {/* Sort By Option & View Toggle */}
          <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-2">
            <select
              value={filters.sortBy}
              onChange={(e) => onUpdateFilters({ sortBy: e.target.value as SortOption })}
              className="py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-amber-500 cursor-pointer"
            >
              <option value="rating_desc">Sort: Highest Rated</option>
              <option value="reviews_desc">Sort: Most Reviews</option>
              <option value="title_asc">Sort: Title (A - Z)</option>
              <option value="year_desc">Sort: Newest First</option>
            </select>

            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-300 dark:border-slate-700">
              <button
                onClick={() => onToggleViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => onToggleViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
                title="Detailed List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
