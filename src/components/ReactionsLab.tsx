import React, { useState } from 'react';
import { ArrowDown, Play } from 'lucide-react';
import { REACTION_PATHWAYS } from '../data/chemistryData';

interface ReactionsLabProps {
  onJumpToLesson: (lessonId: string) => void;
}

export const ReactionsLab: React.FC<ReactionsLabProps> = ({ onJumpToLesson }) => {
  const [selectedPathwayId, setSelectedPathwayId] = useState(REACTION_PATHWAYS[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const pathway =
    REACTION_PATHWAYS.find((p) => p.id === selectedPathwayId) ?? REACTION_PATHWAYS[0];
  const currentStep = pathway.steps[activeStepIndex] ?? pathway.steps[0];

  const handleSelectPathway = (id: string) => {
    setSelectedPathwayId(id);
    setActiveStepIndex(0);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          الكيمياء العضوية
        </p>
        <h1 className="font-display mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-slate-50">
          التحويلات والمعادلات
        </h1>
      </div>

      {/* Pathway Tabs */}
      <div
        role="tablist"
        aria-label="مسارات التحويلات العضوية"
        className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-slate-100/80 p-1.5 dark:border-slate-800 dark:bg-[#11181F]"
      >
        {REACTION_PATHWAYS.map((item) => {
          const active = item.id === pathway.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectPathway(item.id)}
              className={`min-h-[42px] rounded-lg px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-emerald-600 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      {/* Interactive Two-Zone Pathway Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Step Chain Selector */}
        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#11181F]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                المركب الابتدائي
              </span>
              <span
                dir="ltr"
                className="font-mono-chem text-sm font-bold text-emerald-700 dark:text-emerald-400"
              >
                {pathway.startFormula}
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {pathway.steps.map((step, index) => {
                const isSelected = index === activeStepIndex;
                return (
                  <React.Fragment key={step.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStepIndex(index)}
                      className={`w-full rounded-xl border p-3.5 text-right transition-colors min-h-[60px] ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/75 dark:border-emerald-500 dark:bg-emerald-950/35'
                          : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#16202A] dark:hover:bg-[#1C2834]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {index + 1}. {step.title}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono-chem text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 shrink-0"
                        >
                          {step.products}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        شروط التفاعل: {step.conditions}
                      </p>
                    </button>
                    {index < pathway.steps.length - 1 && (
                      <div className="flex justify-center text-slate-400" aria-hidden="true">
                        <ArrowDown className="h-4 w-4" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Equation Inspector Stage */}
        <div className="lg:col-span-7">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#11181F]">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {pathway.title} · الخطوة {activeStepIndex + 1} من {pathway.steps.length}
                </p>
                <h2 className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-slate-50">
                  {currentStep.title}
                </h2>
              </div>

              {/* Balanced Equation Display */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0D141B]">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  المعادلة الكيميائية الموزونة
                </p>
                <p
                  dir="ltr"
                  className="font-mono-chem mt-2 overflow-x-auto text-base font-bold text-emerald-800 sm:text-lg dark:text-emerald-300"
                >
                  {currentStep.equation}
                </p>
              </div>

              {/* Reactants / Conditions / Products Breakdown */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    المتفاعلات
                  </p>
                  <p
                    dir="ltr"
                    className="font-mono-chem mt-1 text-sm font-bold text-slate-900 dark:text-slate-100"
                  >
                    {currentStep.reactants}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    شروط التفاعل
                  </p>
                  <p className="mt-1 text-xs font-bold text-amber-700 dark:text-amber-400">
                    {currentStep.conditions}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    النواتج
                  </p>
                  <p
                    dir="ltr"
                    className="font-mono-chem mt-1 text-sm font-bold text-emerald-700 dark:text-emerald-400"
                  >
                    {currentStep.products}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#151E27]">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  ملاحظة امتحانية:
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {currentStep.note}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onJumpToLesson(currentStep.relatedLessonId)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>شاهد الشرح في المحاضرة المرتبطة</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
