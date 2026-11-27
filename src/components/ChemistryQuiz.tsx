import React, { useMemo, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/chemistryData';
import { evaluateQuizAnswers } from '../utils/curriculum';

interface ChemistryQuizProps {
  onJumpToLesson: (lessonId: string) => void;
}

export const ChemistryQuiz: React.FC<ChemistryQuizProps> = ({ onJumpToLesson }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const pickedIndex = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = typeof pickedIndex === 'number';
  const isCurrentCorrect = pickedIndex === currentQuestion.correctIndex;

  const summary = useMemo(
    () => evaluateQuizAnswers(QUIZ_QUESTIONS, selectedAnswers),
    [selectedAnswers]
  );

  const handlePickOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="mx-auto max-w-2xl space-y-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#121215]">
        <div className="text-center">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            النتيجة
          </p>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums">
            {summary.correctCount} من {summary.totalCount} ({summary.percentage}%)
          </h1>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-5 dark:border-zinc-800">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const picked = selectedAnswers[q.id];
            const ok = picked === q.correctIndex;
            return (
              <div
                key={q.id}
                className="flex flex-col gap-2 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-[#16161A]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    {ok ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        صحيحة
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400">
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        تحتاج مراجعة
                      </span>
                    )}
                    <span className="text-slate-400 dark:text-zinc-500">·</span>
                    <span className="text-slate-600 dark:text-zinc-300">سؤال {idx + 1}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    {q.topic}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToLesson(q.lessonId)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-[#222228] whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>مراجعة المحاضرة</span>
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>إعادة الاختبار من البداية</span>
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            تقييم الفهم الفوري · {currentQuestion.topic}
          </p>
          <h1 className="font-display mt-1 text-2xl font-extrabold text-slate-900 dark:text-zinc-50">
            اختبار الكيمياء العضوية
          </h1>
        </div>
        <span className="font-mono-chem text-sm font-bold text-slate-600 dark:text-zinc-300 tabular-nums shrink-0">
          {currentIndex + 1} / {QUIZ_QUESTIONS.length}
        </span>
      </div>

      {/* Progress Track */}
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-emerald-700 transition-all duration-200 dark:bg-emerald-500"
          style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-zinc-800 dark:bg-[#121215]">
        <h2 className="text-base font-bold leading-relaxed text-slate-900 sm:text-lg dark:text-zinc-50">
          {currentQuestion.prompt}
        </h2>

        {currentQuestion.formula && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center dark:border-zinc-800 dark:bg-[#18181C]">
            <span
              dir="ltr"
              className="font-mono-chem text-sm font-bold text-emerald-800 sm:text-base dark:text-emerald-300"
            >
              {currentQuestion.formula}
            </span>
          </div>
        )}

        {/* Answer Options */}
        <div className="mt-5 space-y-2.5">
          {currentQuestion.options.map((option, idx) => {
            const isPicked = pickedIndex === idx;
            const isCorrectOption = idx === currentQuestion.correctIndex;

            let optionClasses =
              'border-slate-200 bg-white text-slate-800 hover:border-emerald-600/60 hover:bg-emerald-50/40 dark:border-zinc-800 dark:bg-[#18181C] dark:text-zinc-100 dark:hover:border-emerald-500/60 dark:hover:bg-[#202026]';

            if (hasAnsweredCurrent) {
              if (isCorrectOption) {
                optionClasses =
                  'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/45 dark:text-emerald-200';
              } else if (isPicked) {
                optionClasses =
                  'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-200';
              } else {
                optionClasses =
                  'border-slate-200 bg-slate-50/50 text-slate-400 dark:border-zinc-800/80 dark:bg-[#111114] dark:text-zinc-500';
              }
            }

            return (
              <button
                key={option}
                type="button"
                disabled={hasAnsweredCurrent}
                onClick={() => handlePickOption(idx)}
                className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-right text-sm font-semibold transition-colors ${optionClasses}`}
              >
                <span>{option}</span>
                {hasAnsweredCurrent && isCorrectOption && (
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                )}
                {hasAnsweredCurrent && isPicked && !isCorrectOption && (
                  <XCircle
                    className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Chemical Explanation Feedback */}
        {hasAnsweredCurrent && (
          <div className="mt-5 space-y-4 border-t border-slate-200 pt-5 dark:border-zinc-800">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-zinc-800 dark:bg-[#18181C]">
              <p
                className={`text-xs font-bold ${
                  isCurrentCorrect
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {isCurrentCorrect ? 'إجابة صحيحة — تفسير التفاعل:' : 'إجابة غير دقيقة — التفسير الصحيح:'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-200">
                {currentQuestion.explanation}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onJumpToLesson(currentQuestion.lessonId)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-[#222228]"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>راجع الدرس</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-emerald-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                {currentIndex < QUIZ_QUESTIONS.length - 1 ? 'السؤال التالي' : 'عرض النتيجة النهائية'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
