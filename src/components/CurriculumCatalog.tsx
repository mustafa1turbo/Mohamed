import React, { useMemo, useState } from 'react';
import { Check, Play, Search } from 'lucide-react';
import heroPhoto from '../assets/images/organic_chem_hero_1794591543511.jpg';
import {
  calculateProgress,
  filterLessons,
  LessonCategory,
  LessonItem,
} from '../utils/curriculum';
import { LaboratoryFlaskMark, MolecularBondDivider } from './ChemGlyphs';
import { LessonThumbnail } from './LessonThumbnail';

interface CurriculumCatalogProps {
  lessons: LessonItem[];
  activeLessonId: string;
  completedIds: string[];
  onPlayLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onOpenLab: () => void;
  onOpenDrawer: () => void;
}

const BASE_FILTER_TABS: { id: LessonCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'lectures', label: 'المحاضرات' },
  { id: 'alkenes-benzene', label: 'الألكينات والبنزين' },
  { id: 'workshops', label: 'ورش الحل' },
];

export const CurriculumCatalog: React.FC<CurriculumCatalogProps> = ({
  lessons,
  activeLessonId,
  completedIds,
  onPlayLesson,
  onToggleComplete,
  onOpenLab,
  onOpenDrawer,
}) => {
  const [category, setCategory] = useState<LessonCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImgError, setHeroImgError] = useState(false);

  const filteredLessons = useMemo(
    () => filterLessons(lessons, category, searchQuery),
    [lessons, category, searchQuery]
  );

  const progress = useMemo(
    () => calculateProgress(completedIds, lessons.length),
    [completedIds, lessons.length]
  );

  const activeLesson = lessons.find((l) => l.id === activeLessonId) ?? lessons[0];
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const filterTabs = useMemo(
    () =>
      BASE_FILTER_TABS.map((tab) => {
        const count =
          tab.id === 'all'
            ? lessons.length
            : lessons.filter((lesson) => lesson.category === tab.id).length;
        return {
          ...tab,
          label: `${tab.label} (${count})`,
        };
      }),
    [lessons]
  );

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Editorial Split Hero */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11181F]">
        <div className="grid items-stretch lg:grid-cols-12">
          {/* Editorial Copy & Primary CTA */}
          <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                الصف الثالث الثانوي · الكيمياء العضوية
              </p>
              <h1 className="font-display mt-2.5 text-2xl font-extrabold leading-snug text-slate-900 sm:text-4xl lg:text-[2.5rem] dark:text-slate-50 [text-wrap:balance]">
                الكيميائي — الأستاذ محمد السيد
              </h1>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={() => onPlayLesson(activeLesson.id)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-emerald-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500 sm:w-auto whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>
                  {completedIds.length > 0 ? `متابعة: ${activeLesson.title}` : 'ابدأ المحاضرة الأولى'}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={onOpenLab}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors duration-200 hover:border-slate-400 hover:bg-slate-100 active:scale-[0.98] sm:text-sm dark:border-slate-700 dark:bg-[#17212B] dark:text-slate-100 dark:hover:bg-[#1E2B38] whitespace-nowrap shrink-0"
                >
                  <LaboratoryFlaskMark className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                  <span>مختبر التحويلات</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenDrawer}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] sm:text-sm dark:border-slate-700 dark:bg-[#141D25] dark:text-slate-100 dark:hover:bg-[#1A2631] whitespace-nowrap shrink-0"
                >
                  <span>القائمة السريعة</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="relative min-h-[168px] bg-slate-900 sm:min-h-[220px] lg:col-span-5 lg:min-h-[320px]">
            {!heroImgError ? (
              <img
                src={heroPhoto}
                alt="مختبر الكيمياء العضوية — منصة الأستاذ محمد السيد"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[180px] items-center justify-center bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 p-8 text-center text-emerald-300">
                <span dir="ltr" className="font-mono-chem text-lg font-semibold">
                  C₆H₆ · C₂H₄ · CH₄
                </span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
              <p className="text-xs font-semibold text-emerald-300">
                الهيدروكربونات والبنزين العطري
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Progress Strip (directly below Hero) */}
      <section
        aria-label="تقدم الطالب في المحاضرات"
        className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#11181F]"
      >
        <div className="flex items-center justify-between gap-4 sm:justify-start">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              إنجاز المنهج الحالي
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {progress.completedCount} من {progress.totalCount} محاضرات مكتملة
            </p>
          </div>
          <span className="font-mono-chem text-lg font-bold text-emerald-700 dark:text-emerald-400 tabular-nums sm:hidden">
            {progress.percentage}%
          </span>
        </div>

        <div className="flex flex-1 items-center gap-4 sm:max-w-md">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-700 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-emerald-500"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
          <span className="font-mono-chem hidden text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums sm:inline">
            {progress.percentage}%
          </span>
        </div>
      </section>

      {/* Filter Toolbar & Search */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-50">
                المحاضرات وورش الحل
              </h2>
              <MolecularBondDivider className="hidden sm:block h-4 w-14 text-emerald-700/60 dark:text-emerald-400/60" />
            </div>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="catalog-search" className="sr-only">
              ابحث في المحاضرات
            </label>
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن محاضرة، ماركونيكوف، بنزين..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pr-10 pl-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-[#11181F] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Segmented Filter Controls */}
        <div
          role="tablist"
          aria-label="تصفية المحاضرات حسب القسم"
          className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-slate-100/80 p-1.5 dark:border-slate-800 dark:bg-[#11181F]"
        >
          {filterTabs.map((tab) => {
            const isSelected = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setCategory(tab.id)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-emerald-600 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Video Cards Grid */}
        {filteredLessons.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-[#11181F]">
            <p className="text-base font-bold text-slate-800 dark:text-slate-100">
              لم نجد محاضرات مطابقة لكلمة البحث
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              جرّب البحث باسم آخر مثل «الميثان» أو «البنزين» أو اعرض كل المحاضرات.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 min-h-[44px] rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600"
            >
              عرض كل المحاضرات
            </button>
          </div>
        ) : (
          <div
            data-testid="lesson-grid"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredLessons.map((lesson) => {
              const isCompleted = completedSet.has(lesson.id);
              const isActive = lesson.id === activeLessonId;

              return (
                <article
                  key={lesson.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${
                    isActive
                      ? 'border-emerald-600/80 bg-white dark:border-emerald-500/70 dark:bg-[#131C24]'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#11181F] dark:hover:border-slate-700'
                  }`}
                >
                  {/* Thumbnail Trigger */}
                  <button
                    type="button"
                    onClick={() => onPlayLesson(lesson.id)}
                    aria-label={`تشغيل ${lesson.title}`}
                    className="relative block aspect-video w-full overflow-hidden text-right focus-visible:outline-2 focus-visible:outline-emerald-600"
                  >
                    <LessonThumbnail
                      coverKey={lesson.coverKey}
                      title={lesson.title}
                      orderLabel={lesson.orderLabel}
                      formula={lesson.featuredFormula}
                      className="h-full w-full"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-emerald-800 shadow-lg transition-transform duration-200 group-hover:scale-110"
                    >
                      <Play className="h-5 w-5 fill-current -mr-0.5" />
                    </span>
                  </button>

                  {/* Card Body — Zero-Pill Metadata */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="truncate font-medium">
                          {lesson.categoryLabel} · {lesson.unitName}
                        </span>
                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            مكتملة
                          </span>
                        )}
                      </div>

                      <h3 className="font-display mt-2 text-lg font-bold leading-snug text-slate-900 dark:text-slate-50">
                        {lesson.title}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {lesson.subtitle}
                      </p>

                      {/* Clean unboxed key topics line */}
                      <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {lesson.keyTopics.join(' · ')}
                      </p>
                    </div>

                    {/* Action Row */}
                    <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => onPlayLesson(lesson.id)}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 active:scale-[0.98] dark:bg-emerald-600 dark:hover:bg-emerald-500 whitespace-nowrap"
                      >
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        <span>{isActive ? 'مشاهدة الآن' : 'فتح المحاضرة'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleComplete(lesson.id)}
                        aria-label={
                          isCompleted
                            ? `إلغاء إتمام ${lesson.title}`
                            : `تحديد ${lesson.title} كمكتملة`
                        }
                        aria-pressed={isCompleted}
                        className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border px-3 text-xs font-semibold transition-colors ${
                          isCompleted
                            ? 'border-emerald-600/50 bg-emerald-50 text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-950/50 dark:text-emerald-300'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#16202A] dark:text-slate-300 dark:hover:bg-[#1D2A36]'
                        }`}
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
