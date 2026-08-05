import React from 'react';
import { BookCategory } from '../types';
import { CATEGORY_DETAILS } from '../data/booksData';
import { HotkeyBadge } from './HotkeyBadge';
import { Library, GraduationCap, BookOpen, Lightbulb, BookMarked, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface CategoryNavProps {
  activeCategory: BookCategory;
  onSelectCategory: (category: BookCategory) => void;
  categoryCounts: Record<BookCategory, number>;
  pressedKey?: string | null;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Library,
  GraduationCap,
  BookOpen,
  Lightbulb,
  BookMarked,
  Layers
};

export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
  categoryCounts,
  pressedKey
}) => {
  const categories: BookCategory[] = ['all', 'school', 'fiction', 'non-fiction', 'reference'];

  return (
    <div className="w-full bg-slate-900 text-white p-4 rounded-2xl shadow-lg border border-slate-800">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-amber-400" />
            Book Categories & Keyboard Navigation
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Press numeric hotkeys <kbd className="bg-slate-800 text-amber-400 px-1 py-0.5 rounded font-mono border border-slate-700">1</kbd>, <kbd className="bg-slate-800 text-amber-400 px-1 py-0.5 rounded font-mono border border-slate-700">2</kbd>, <kbd className="bg-slate-800 text-amber-400 px-1 py-0.5 rounded font-mono border border-slate-700">3</kbd>, <kbd className="bg-slate-800 text-amber-400 px-1 py-0.5 rounded font-mono border border-slate-700">4</kbd>, or <kbd className="bg-slate-800 text-amber-400 px-1 py-0.5 rounded font-mono border border-slate-700">0</kbd> anywhere to switch instantly
          </p>
        </div>

        {pressedKey && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="self-start md:self-auto px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full text-xs font-mono flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            Hotkey [{pressedKey}] Pressed!
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {categories.map((catKey) => {
          const detail = CATEGORY_DETAILS[catKey];
          const isActive = activeCategory === catKey;
          const isRecentlyPressed = pressedKey === detail.key;
          const IconComponent = ICON_MAP[detail.icon] || BookOpen;
          const count = categoryCounts[catKey] ?? 0;

          return (
            <button
              key={catKey}
              onClick={() => onSelectCategory(catKey)}
              className={`relative flex flex-col justify-between p-3.5 rounded-xl text-left transition-all duration-200 border cursor-pointer group ${
                isActive
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-medium shadow-md shadow-amber-500/10 translate-y-[-2px]'
                  : 'bg-slate-800/80 text-slate-200 border-slate-700/80 hover:bg-slate-800 hover:border-slate-600'
              } ${isRecentlyPressed ? 'ring-2 ring-amber-400 scale-[1.02]' : ''}`}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <div
                  className={`p-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-700/50 text-amber-400 group-hover:bg-amber-500/20'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>

                <HotkeyBadge
                  hotkey={detail.key}
                  active={isActive || isRecentlyPressed}
                  size="sm"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-1">
                  <span className={`text-sm font-semibold tracking-tight ${isActive ? 'text-slate-950' : 'text-slate-100'}`}>
                    {detail.label}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                      isActive
                        ? 'bg-slate-950/15 text-slate-950 font-bold'
                        : 'bg-slate-700/60 text-slate-300'
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <p
                  className={`text-[11px] line-clamp-1 mt-0.5 ${
                    isActive ? 'text-slate-850 opacity-90' : 'text-slate-400'
                  }`}
                >
                  {detail.description}
                </p>
              </div>

              {isActive && (
                <motion.div
                  layoutId="activeCategoryIndicator"
                  className="absolute -bottom-1 left-4 right-4 h-1 bg-amber-400 rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
