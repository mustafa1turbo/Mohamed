import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  ListVideo,
  Maximize2,
  Minimize2,
  Play,
} from 'lucide-react';
import {
  buildYouTubeEmbedUrl,
  getAdjacentLessons,
  LessonItem,
} from '../utils/curriculum';

interface VideoTheaterProps {
  lessons: LessonItem[];
  activeLesson: LessonItem;
  completedIds: string[];
  notesByLesson: Record<string, string>;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onSaveNote: (lessonId: string, note: string) => void;
  onOpenDrawer: () => void;
}

export const VideoTheater: React.FC<VideoTheaterProps> = ({
  lessons,
  activeLesson,
  completedIds,
  notesByLesson,
  onSelectLesson,
  onToggleComplete,
  onSaveNote,
  onOpenDrawer,
}) => {
  const [focusMode, setFocusMode] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<'details' | 'notes'>('details');

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);
  const isCompleted = completedSet.has(activeLesson.id);
  const { prev, next } = useMemo(
    () => getAdjacentLessons(lessons, activeLesson.id),
    [lessons, activeLesson.id]
  );

  const noteText = notesByLesson[activeLesson.id] ?? '';

  return (
    <div className="space-y-6">
      {/* Top Theater Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-zinc-400">
            <span className="font-mono-chem font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              #{activeLesson.orderLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{activeLesson.unitName}</span>
          </div>
          <h1 className="font-display mt-1 truncate text-xl font-bold text-slate-900 sm:text-2xl dark:text-zinc-50">
            {activeLesson.title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile & Desktop Quick Video Picker Sheet Trigger */}
          <button
            type="button"
            onClick={onOpenDrawer}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-50 active:scale-[0.98] dark:border-zinc-700 dark:bg-[#18181C] dark:text-zinc-100 dark:hover:bg-[#222228] whitespace-nowrap shrink-0"
          >
            <ListVideo className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <span>قائمة المحاضرات ({lessons.length})</span>
          </button>

          {/* Desktop Focus Mode Toggle */}
          <button
            type="button"
            onClick={() => setFocusMode((f) => !f)}
            aria-pressed={focusMode}
            className="hidden lg:inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#18181C] dark:text-zinc-200 dark:hover:bg-[#222228] whitespace-nowrap shrink-0"
          >
            {focusMode ? (
              <>
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
                <span>إظهار القائمة الجانبية</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                <span>وضع التركيز</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Theater Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Video Stage + Controls + Notes */}
        <div className={focusMode ? 'lg:col-span-12 space-y-5' : 'lg:col-span-8 space-y-5'}>
          {/* 16:9 YouTube Player Stage */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-black shadow-sm dark:border-zinc-800">
            <div className="relative aspect-video w-full">
              <iframe
                key={activeLesson.youtubeId}
                src={buildYouTubeEmbedUrl(activeLesson.youtubeId)}
                title={activeLesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>

          {/* Playback & Completion Controls Bar (Ergonomic Touch Targets) */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 dark:border-zinc-800 dark:bg-[#121215]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleComplete(activeLesson.id)}
                aria-pressed={isCompleted}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600'
                    : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-zinc-700 dark:bg-[#18181C] dark:text-zinc-100 dark:hover:bg-[#222228]'
                }`}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{isCompleted ? 'تمت مشاهدة المحاضرة' : 'تحديد كمكتملة'}</span>
              </button>

              <a
                href={activeLesson.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#18181C] dark:text-zinc-200 dark:hover:bg-[#222228] whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>فتح في يوتيوب</span>
              </a>
            </div>

            {/* Prev / Next Navigation */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!prev}
                onClick={() => prev && onSelectLesson(prev.id)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-[#18181C] dark:text-zinc-100 dark:hover:bg-[#222228] whitespace-nowrap shrink-0"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                <span>السابقة</span>
              </button>

              <button
                type="button"
                disabled={!next}
                onClick={() => next && onSelectLesson(next.id)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-emerald-600 dark:hover:bg-emerald-500 whitespace-nowrap shrink-0"
              >
                <span>التالية</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Lesson Summary & Notes Section (Segmented tabs on mobile, stacked cleanly on desktop) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#121215]">
            <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setMobilePanel('details')}
                className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  mobilePanel === 'details'
                    ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100'
                }`}
              >
                محاور المحاضرة والمعادلة
              </button>
              <button
                type="button"
                onClick={() => setMobilePanel('notes')}
                className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  mobilePanel === 'notes'
                    ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100'
                }`}
              >
                ملاحظاتك الخاصة
              </button>
            </div>

            {mobilePanel === 'details' ? (
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    عنوان المحاضرة على يوتيوب: {activeLesson.officialChannelTitle}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-200">
                    {activeLesson.subtitle}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-zinc-800 dark:bg-[#18181C]">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
                    المعادلة / الصيغة المحورية
                  </p>
                  <p
                    dir="ltr"
                    className="font-mono-chem mt-1 text-sm font-semibold text-emerald-800 sm:text-base dark:text-emerald-300"
                  >
                    {activeLesson.featuredFormula}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-zinc-100">
                    أهم نقاط الشرح في الفيديو:
                  </p>
                  <ul className="mt-2 space-y-2">
                    {activeLesson.keyTopics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-zinc-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <label
                  htmlFor="lesson-notes-area"
                  className="block text-xs font-semibold text-slate-700 dark:text-zinc-300"
                >
                  ملاحظات المحاضرة
                </label>
                <textarea
                  id="lesson-notes-area"
                  rows={5}
                  value={noteText}
                  onChange={(e) => onSaveNote(activeLesson.id, e.target.value)}
                  placeholder="اكتب ملاحظاتك هنا..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-[#18181C] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-500"
                />
                {noteText.length > 0 && (
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums">
                    محفوظة ({noteText.length})
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Desktop Playlist Rail */}
        {!focusMode && (
          <aside
            aria-label="قائمة تشغيل المحاضرات"
            className="hidden lg:col-span-4 lg:flex lg:flex-col rounded-2xl border border-slate-200 bg-white dark:border-zinc-800 dark:bg-[#121215]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 dark:border-zinc-800">
              <div>
                <h2 className="font-display text-sm font-bold text-slate-900 dark:text-zinc-50">
                  مسار الكورس الكامل
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400 tabular-nums">
                  {completedIds.length} / {lessons.length} مكتمل
                </p>
              </div>
            </div>

            <ul className="flex-1 space-y-1.5 overflow-y-auto p-3 max-h-[620px]">
              {lessons.map((lesson) => {
                const active = lesson.id === activeLesson.id;
                const done = completedSet.has(lesson.id);

                return (
                  <li key={lesson.id}>
                    <button
                      type="button"
                      onClick={() => onSelectLesson(lesson.id)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-right transition-colors ${
                        active
                          ? 'border-emerald-600/70 bg-emerald-50/80 dark:border-emerald-500/50 dark:bg-[#141E1A]'
                          : 'border-transparent hover:bg-slate-50 dark:hover:bg-[#1A1A1F]'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono-chem text-xs font-bold tabular-nums ${
                          active
                            ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                            : done
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                              : 'bg-slate-100 text-slate-600 dark:bg-[#1F1F25] dark:text-zinc-300'
                        }`}
                      >
                        {active ? (
                          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        ) : done ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          lesson.orderLabel
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-slate-900 dark:text-zinc-100">
                          {lesson.title}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-zinc-400">
                          {lesson.categoryLabel}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
};
