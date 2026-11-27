import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BookOpenCheck, LayoutGrid, PlayCircle } from 'lucide-react';
import { BenzeneCrestIcon, LaboratoryFlaskMark } from './components/ChemGlyphs';
import { ChemistryQuiz } from './components/ChemistryQuiz';
import { CurriculumCatalog } from './components/CurriculumCatalog';
import { CurriculumDrawer } from './components/CurriculumDrawer';
import { ReactionsLab } from './components/ReactionsLab';
import { ThemeMorphToggle } from './components/ThemeMorphToggle';
import { VideoTheater } from './components/VideoTheater';
import { LESSONS } from './data/chemistryData';

type AppTab = 'catalog' | 'theater' | 'lab' | 'quiz';

const THEME_STORAGE_KEY = 'alkimiyaei-theme';
const ACTIVE_LESSON_KEY = 'alkimiyaei-active-lesson';
const COMPLETED_KEY = 'alkimiyaei-completed';
const NOTES_KEY = 'alkimiyaei-notes';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [activeTab, setActiveTab] = useState<AppTab>('catalog');
  const [activeLessonId, setActiveLessonId] = useState<string>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(ACTIVE_LESSON_KEY) : null;
    return saved && LESSONS.some((l) => l.id === saved) ? saved : LESSONS[0].id;
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? readStoredJson<string[]>(COMPLETED_KEY, []) : []
  );

  const [notesByLesson, setNotesByLesson] = useState<Record<string, string>>(() =>
    typeof window !== 'undefined' ? readStoredJson<Record<string, string>>(NOTES_KEY, {}) : {}
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_LESSON_KEY, activeLessonId);
    } catch {
      // Ignore storage failures
    }
  }, [activeLessonId]);

  useEffect(() => {
    try {
      localStorage.setItem(COMPLETED_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage failures
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notesByLesson));
    } catch {
      // Ignore storage failures
    }
  }, [notesByLesson]);

  const activeLesson = LESSONS.find((l) => l.id === activeLessonId) ?? LESSONS[0];

  const handlePlayLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setActiveTab('theater');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleComplete = (lessonId: string) => {
    setCompletedIds((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const handleSaveNote = (lessonId: string, note: string) => {
    setNotesByLesson((prev) => ({
      ...prev,
      [lessonId]: note,
    }));
  };

  const handleSwitchTab = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'catalog', label: 'المحاضرات', icon: LayoutGrid },
    { id: 'theater', label: 'المشغّل', icon: PlayCircle },
    { id: 'lab', label: 'التحويلات', icon: LaboratoryFlaskMark },
    { id: 'quiz', label: 'الاختبار', icon: BookOpenCheck },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F8F7] text-[#0F172A] transition-colors duration-200 dark:bg-[#0B1014] dark:text-[#F1F5F9]">
        {/* Sticky Top Header — Strictly follows 3-Zone Top Bar Contract */}
        <header className="sticky top-0 z-30 h-[52px] border-b border-slate-200/90 bg-white/90 backdrop-blur-md md:h-16 dark:border-slate-800/90 dark:bg-[#0B1014]/90">
          <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <button
              type="button"
              onClick={() => handleSwitchTab('catalog')}
              className="flex items-center gap-2.5 text-right focus-visible:outline-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0"
            >
              <BenzeneCrestIcon className="h-7 w-7 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span className="font-display text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-slate-50 whitespace-nowrap shrink-0">
                الكيميائي · أ. محمد السيد
              </span>
            </button>

            {/* Zone 2: 4 Single-Line Desktop Nav Links with Sliding Active Indicator */}
            <nav
              aria-label="التنقل الرئيسي"
              className="hidden md:flex items-center gap-7 text-sm font-semibold"
            >
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSwitchTab(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="desktop-nav-underline"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-emerald-700 dark:bg-emerald-400"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action (Theme Switch) */}
            <div className="flex items-center shrink-0">
              <ThemeMorphToggle isDark={isDark} onToggle={() => setIsDark((d) => !d)} />
            </div>
          </div>
        </header>

        {/* Main Content Workspace with Lightweight View Cross-Fade */}
        <main className="mx-auto max-w-7xl px-4 pt-5 pb-24 sm:px-6 md:pt-8 md:pb-14 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'catalog' && (
                <CurriculumCatalog
                  lessons={LESSONS}
                  activeLessonId={activeLesson.id}
                  completedIds={completedIds}
                  onPlayLesson={handlePlayLesson}
                  onToggleComplete={handleToggleComplete}
                  onOpenLab={() => handleSwitchTab('lab')}
                  onOpenDrawer={() => setIsDrawerOpen(true)}
                />
              )}

              {activeTab === 'theater' && (
                <VideoTheater
                  lessons={LESSONS}
                  activeLesson={activeLesson}
                  completedIds={completedIds}
                  notesByLesson={notesByLesson}
                  onSelectLesson={setActiveLessonId}
                  onToggleComplete={handleToggleComplete}
                  onSaveNote={handleSaveNote}
                  onOpenDrawer={() => setIsDrawerOpen(true)}
                />
              )}

              {activeTab === 'lab' && <ReactionsLab onJumpToLesson={handlePlayLesson} />}

              {activeTab === 'quiz' && <ChemistryQuiz onJumpToLesson={handlePlayLesson} />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Quiet Editorial Footer (Desktop) */}
        <footer className="hidden md:block border-t border-slate-200/80 bg-white/60 py-6 dark:border-slate-800/80 dark:bg-[#0D1318]">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 text-xs text-slate-500 lg:px-8 dark:text-slate-400">
            <p>الكيميائي · أ. محمد السيد</p>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              القائمة السريعة ({LESSONS.length})
            </button>
          </div>
        </footer>

        {/* Fixed Mobile Bottom Navigation Bar (Thumb Zone, 64px height) */}
        <nav
          aria-label="القائمة السفلية للهاتف"
          className="fixed right-0 bottom-0 left-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe md:hidden dark:border-slate-800 dark:bg-[#0E151B]/95"
        >
          <div className="grid h-16 grid-cols-4 items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSwitchTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors ${
                    active
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mobile-tab-indicator"
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden="true"
                      className="absolute top-0 h-0.5 w-8 rounded-full bg-emerald-700 dark:bg-emerald-400"
                    />
                  )}
                  <Icon className="h-[21px] w-[21px]" aria-hidden="true" />
                  <span className="text-[11px] font-bold tracking-tight whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Interactive Curriculum Picker Drawer / Mobile Bottom Sheet */}
        <CurriculumDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          lessons={LESSONS}
          activeLessonId={activeLesson.id}
          completedIds={completedIds}
          onSelectLesson={handlePlayLesson}
        />
      </div>
    </MotionConfig>
  );
}
