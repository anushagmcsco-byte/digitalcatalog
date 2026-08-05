import React, { useState } from 'react';
import { Book, BookCategory } from '../types';
import { CATEGORY_DETAILS } from '../data/booksData';
import {
  X,
  PlusCircle,
  BookPlus,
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
  Code2,
  Check
} from 'lucide-react';

interface AdminAddBookModalProps {
  onClose: () => void;
  onAddBook: (newBook: Book) => void;
  defaultCategory?: BookCategory;
}

const AVAILABLE_ICONS = [
  { name: 'BookOpen', icon: BookOpen, label: 'Standard Book' },
  { name: 'GraduationCap', icon: GraduationCap, label: 'Education / School' },
  { name: 'Atom', icon: Atom, label: 'Physics / Science' },
  { name: 'Binary', icon: Binary, label: 'Math / Computing' },
  { name: 'Landmark', icon: Landmark, label: 'History / Social' },
  { name: 'FlaskConical', icon: FlaskConical, label: 'Chemistry' },
  { name: 'Dna', icon: Dna, label: 'Biology / Genetics' },
  { name: 'TrendingUp', icon: TrendingUp, label: 'Economics / Finance' },
  { name: 'Feather', icon: Feather, label: 'Literature / Poetry' },
  { name: 'Eye', icon: Eye, label: 'Mystery / Dystopian' },
  { name: 'Compass', icon: Compass, label: 'Adventure / Epic' },
  { name: 'Globe', icon: Globe, label: 'Geography / World' },
  { name: 'Brain', icon: Brain, label: 'Psychology / Mind' },
  { name: 'Telescope', icon: Telescope, label: 'Astronomy / Space' },
  { name: 'BookCheck', icon: BookCheck, label: 'Dictionary / Language' },
  { name: 'Map', icon: Map, label: 'Atlas / Maps' },
  { name: 'Stethoscope', icon: Stethoscope, label: 'Medical / Health' },
  { name: 'Code2', icon: Code2, label: 'Software / Code' }
];

const AVAILABLE_GRADIENTS = [
  { name: 'Blue & Indigo', value: 'from-blue-600 to-indigo-800' },
  { name: 'Emerald & Teal', value: 'from-emerald-600 to-teal-800' },
  { name: 'Amber & Orange', value: 'from-amber-600 to-orange-800' },
  { name: 'Cyan & Deep Blue', value: 'from-cyan-600 to-blue-800' },
  { name: 'Purple & Slate', value: 'from-purple-900 to-slate-900' },
  { name: 'Rose & Burgundy', value: 'from-rose-700 to-pink-900' },
  { name: 'Gold & Yellow', value: 'from-yellow-600 to-amber-900' },
  { name: 'Dark Slate & Zinc', value: 'from-slate-800 to-zinc-950' }
];

export const AdminAddBookModal: React.FC<AdminAddBookModalProps> = ({
  onClose,
  onAddBook,
  defaultCategory = 'school'
}) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState<BookCategory>(
    defaultCategory === 'all' ? 'school' : defaultCategory
  );
  const [subcategory, setSubcategory] = useState('');
  const [description, setDescription] = useState('');
  const [gradeLevel, setGradeLevel] = useState('');
  const [coverIcon, setCoverIcon] = useState('GraduationCap');
  const [coverGradient, setCoverGradient] = useState('from-blue-600 to-indigo-800');
  const [publishedYear, setPublishedYear] = useState<number>(new Date().getFullYear());
  const [publisher, setPublisher] = useState('');
  const [isbn, setIsbn] = useState('');
  const [pages, setPages] = useState<number>(300);
  const [tagsInput, setTagsInput] = useState('');
  const [sampleExcerpt, setSampleExcerpt] = useState('');
  const [tocInput, setTocInput] = useState('');
  const [initialRating, setInitialRating] = useState<number>(4.8);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !author.trim() || !description.trim()) {
      alert('Please fill in required fields: Title, Author, and Description.');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const tableOfContents = tocInput
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const generatedIsbn = isbn.trim() || `978-${Math.floor(1000000000 + Math.random() * 9000000000)}`;

    const newBook: Book = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      author: author.trim(),
      category,
      subcategory: subcategory.trim() || CATEGORY_DETAILS[category]?.label,
      description: description.trim(),
      coverGradient,
      coverIcon,
      publishedYear: Number(publishedYear) || new Date().getFullYear(),
      publisher: publisher.trim() || 'Independent / Academic Press',
      isbn: generatedIsbn,
      pages: Number(pages) || 250,
      tags: tags.length > 0 ? tags : [category, 'Custom Book'],
      averageRating: Number(initialRating) || 4.5,
      ratingsCount: 1,
      gradeLevel: gradeLevel.trim() || undefined,
      tableOfContents: tableOfContents.length > 0 ? tableOfContents : undefined,
      sampleExcerpt: sampleExcerpt.trim() || undefined
    };

    onAddBook(newBook);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header Bar */}
        <div className="p-5 bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold">
              <BookPlus className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight flex items-center gap-2">
                Admin Panel: Add New Book
              </h2>
              <p className="text-xs text-amber-300 font-medium">
                Add item & automatically store in target category page
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-900 dark:text-slate-100">
          {/* Target Category Selection (Crucial part) */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2">
              Select Target Category Page *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(
                [
                  { id: 'school', label: 'School (Press 1)', desc: 'Textbooks, STEM & Prep' },
                  { id: 'fiction', label: 'Fiction (Press 2)', desc: 'Novels & Classics' },
                  { id: 'non-fiction', label: 'Non-Fiction (Press 3)', desc: 'Memoirs & History' },
                  { id: 'reference', label: 'Reference (Press 4)', desc: 'Atlases & Manuals' }
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    category === cat.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-xs'
                      : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                  }`}
                >
                  <div className="text-xs font-bold">{cat.label}</div>
                  <div className={`text-[10px] mt-0.5 ${category === cat.id ? 'text-slate-900' : 'text-slate-400'}`}>
                    {cat.desc}
                  </div>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
              Note: When saved, this book will immediately appear under the <strong>{CATEGORY_DETAILS[category]?.label}</strong> catalog page.
            </p>
          </div>

          {/* Primary Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                Book Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Advanced Quantum Mechanics"
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                Author Name(s) *
              </label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Dr. Richard Feynman"
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Secondary Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                Subcategory / Field
              </label>
              <input
                type="text"
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                placeholder="e.g. Quantum Physics"
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                Grade / Audience Level
              </label>
              <input
                type="text"
                value={gradeLevel}
                onChange={(e) => setGradeLevel(e.target.value)}
                placeholder="e.g. Grades 11-12 or College"
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                Initial Catalog Rating
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={initialRating}
                onChange={(e) => setInitialRating(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Synopsis Description */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
              Description / Synopsis *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide a comprehensive summary of the book contents..."
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {/* Cover Style Picker */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5">
                Cover Background Gradient Theme
              </label>
              <select
                value={coverGradient}
                onChange={(e) => setCoverGradient(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-bold focus:outline-hidden focus:ring-2 focus:ring-amber-500 cursor-pointer"
              >
                {AVAILABLE_GRADIENTS.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.name}
                  </option>
                ))}
              </select>

              {/* Preview Gradient */}
              <div className={`mt-2 h-10 rounded-xl bg-gradient-to-r ${coverGradient} flex items-center justify-center text-white text-xs font-bold border border-white/20 shadow-xs`}>
                Theme Preview
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5">
                Cover Subject Icon
              </label>
              <div className="grid grid-cols-6 gap-1.5 max-h-24 overflow-y-auto p-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700">
                {AVAILABLE_ICONS.map((item) => {
                  const IconComp = item.icon;
                  const isSelected = coverIcon === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setCoverIcon(item.name)}
                      className={`p-2 rounded-lg flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 font-bold scale-105'
                          : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                      title={item.label}
                    >
                      <IconComp className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Publishing Details */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                Published Year
              </label>
              <input
                type="number"
                value={publishedYear}
                onChange={(e) => setPublishedYear(Number(e.target.value))}
                className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                Publisher
              </label>
              <input
                type="text"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
                placeholder="e.g. Pearson"
                className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                ISBN Code
              </label>
              <input
                type="text"
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
                placeholder="e.g. 978-0123456789"
                className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-mono font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                Total Pages
              </label>
              <input
                type="number"
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-semibold"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
              Search Tags (comma-separated)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="e.g. Physics, Science, Mechanics, AP Physics, Lab"
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-medium"
            />
          </div>

          {/* Table of Contents & Excerpt (Optional) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                Table of Contents (One chapter per line)
              </label>
              <textarea
                rows={3}
                value={tocInput}
                onChange={(e) => setTocInput(e.target.value)}
                placeholder="Chapter 1: Introduction&#10;Chapter 2: Core Dynamics&#10;Chapter 3: Advanced Applications"
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                Sample Excerpt / Key Citation
              </label>
              <textarea
                rows={3}
                value={sampleExcerpt}
                onChange={(e) => setSampleExcerpt(e.target.value)}
                placeholder="An opening sentence or key takeaway from the book..."
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-medium"
              />
            </div>
          </div>

          {/* Submit Footer Button */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-xs font-extrabold bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              Save & Store in Category Page
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
