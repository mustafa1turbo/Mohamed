import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Play, Search } from 'lucide-react';
import {
  filterLessons,
  LessonCategory,
  LessonItem,
} from '../utils/curriculum';
import { PrecisionCloseButton } from './PrecisionCloseButton';

interface CurriculumDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lessons: LessonItem[];
  activeLessonId: string;
  completedIds: string[];
  onSelectLesson: (lessonId: string) => void;
}

const DRAWER_CATEGORIES: { id: LessonCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'lectures', label: 'المحاضرات' },
  { id: 'alkenes-benzene', label: 'الألكينات والبنزين' },
  { id: 'workshops', label: 'ورش الحل' },
];

export const CurriculumDrawer: React.FC<CurriculumDrawerProps> = ({
  isOpen,
  onClose,
  lessons,
  activeLessonId,
  completedIds,
  onSelectLesson,
}) => {
  const [category, setCategory] = useState<LessonCategory>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filtered = filterLessons(lessons, category, query);
  const completedSet = new Set(completedIds);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center md:items-stretch md:justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-curriculum-title"
        >
          {/* Animated Backdrop Scrim */}
          <motion.button
            type="button"
            aria-label="إغلاق قائمة المحاضرات"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Responsive Container: Mobile Bottom Sheet / Desktop Side Drawer */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[86dvh] w-full flex-col rounded-t-3xl border-t border-slate-200 bg-white shadow-2xl md:h-full md:max-h-full md:w-[440px] md:rounded-none md:border-t-0 md:border-r md:border-slate-200 dark:border-zinc-800 dark:bg-[#101013]"
          >
            {/* Mobile Thumb Drag Handle */}
            <div className="flex justify-center pt-3 pb-1 md:hidden" aria-hidden="true">
              <div className="h-1.5 w-11 rounded-full bg-slate-300 dark:bg-zinc-700" />
            </div>

            {/* Drawer Header with Redesigned Circular Close Button */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-zinc-800">
              <div className="min-w-0">
                <h2
                  id="drawer-curriculum-title"
                  className="font-display truncate text-lg font-bold text-slate-900 dark:text-zinc-50"
                >
                  قائمة المحاضرات والورش
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400 tabular-nums">
                  {lessons.length} محاضرات
                </p>
              </div>
              <PrecisionCloseButton onClick={onClose} label="إغلاق قائمة الفيديوهات" />
            </div>

            {/* Search & Segmented Category Filter */}
            <div className="space-y-3 border-b border-slate-200 px-5 py-3.5 dark:border-zinc-800">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500"
                  aria-hidden="true"
                />
                <label htmlFor="drawer-lesson-search" className="sr-only">
                  ابحث في المحاضرات
                </label>
                <input
                  id="drawer-lesson-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ابحث بالعنوان أو اسم المركب..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pr-10 pl-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#18181C] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-500"
                />
              </div>

              <div
                className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
                role="tablist"
                aria-label="تصنيف الفيديوهات"
              >
                {DRAWER_CATEGORIES.map((tab) => {
                  const active = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(tab.id)}
                      className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:bg-[#18181C] dark:text-zinc-400 dark:hover:bg-[#222228] dark:hover:text-zinc-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Video List */}
            <div className="flex-1 overflow-y-auto px-4 py-3 pb-safe">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-sm font-semibold text-slate-700 dark:text-zinc-300">
                    لا توجد محاضرات مطابقة لبحثك
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('all');
                      setQuery('');
                    }}
                    className="mt-3 min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    عرض جميع المحاضرات
                  </button>
                </div>
              ) : (
                <ul className="space-y-2">
                  {filtered.map((lesson) => {
                    const isActive = lesson.id === activeLessonId;
                    const isCompleted = completedSet.has(lesson.id);

                    return (
                      <li key={lesson.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectLesson(lesson.id);
                            onClose();
                          }}
                          className={`group flex w-full items-center gap-3.5 rounded-2xl border p-3 text-right transition-all duration-150 min-h-[68px] ${
                            isActive
                              ? 'border-emerald-600/70 bg-emerald-50/80 dark:border-emerald-500/50 dark:bg-[#141E1A]'
                              : 'border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-zinc-800 dark:bg-[#151519] dark:hover:border-zinc-700 dark:hover:bg-[#1C1C22]'
                          }`}
                        >
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono-chem text-sm font-bold tabular-nums transition-colors ${
                              isActive
                                ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                                : isCompleted
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                                  : 'bg-slate-100 text-slate-700 dark:bg-[#1F1F25] dark:text-zinc-300'
                            }`}
                          >
                            {isActive ? (
                              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                            ) : isCompleted ? (
                              <Check className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              lesson.orderLabel
                            )}
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                              <span className="whitespace-nowrap shrink-0">
                                {lesson.categoryLabel}
                              </span>
                              <span aria-hidden="true" className="shrink-0">
                                ·
                              </span>
                              <span dir="ltr" className="font-mono-chem min-w-0 truncate">
                                {lesson.featuredFormula}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-sm font-bold text-slate-900 dark:text-zinc-50">
                              {lesson.title}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
