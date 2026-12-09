import React from "react";

interface IllustrationProps {
  compact?: boolean;
}

/**
 * 1. Website Development:
 * Warm cream desktop & mobile layout silhouettes with maroon action accent.
 */
export const WebsiteServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <div
      className={`relative w-full rounded-2xl bg-[#F2E2D6] dark:bg-[#24141C] border border-[#DFCBC5] dark:border-[#65404D] overflow-hidden ${
        compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
      }`}
      aria-hidden="true"
    >
      <div className="relative z-10 h-full flex items-center justify-center">
        <div
          className={`w-[86%] max-w-[340px] rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] shadow-card overflow-hidden ${
            compact ? "p-3" : "p-5"
          }`}
        >
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#DFCBC5] dark:border-[#65404D]">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#DFCBC5] dark:bg-[#65404D]" />
              <span className="w-2 h-2 rounded-full bg-[#DFCBC5] dark:bg-[#65404D]" />
              <span className="w-2 h-2 rounded-full bg-[#C87D55] dark:bg-[#EFBAC6]" />
            </div>
            <div className="h-2 w-12 rounded-full bg-[#74243D]/25 dark:bg-[#EFBAC6]/35" />
          </div>

          <div className="grid grid-cols-12 gap-3 items-center">
            <div className="col-span-7 space-y-2">
              <div className="h-2.5 w-full rounded-full bg-[#2B191F]/80 dark:bg-[#FFF1E8]/85" />
              <div className="h-2 w-4/5 rounded-full bg-[#665057]/35 dark:bg-[#D3B9BF]/35" />
              <div className="pt-1">
                <div className="inline-block h-5 w-16 rounded-md bg-[#74243D] dark:bg-[#FFF1E8]" />
              </div>
            </div>
            <div className="col-span-5 aspect-[4/3] rounded-lg bg-[#F8EDE4] dark:bg-[#1C1117] border border-[#DFCBC5] dark:border-[#65404D] flex items-center justify-center">
              <div className="w-7 h-7 rounded-lg bg-[#C87D55]/35 dark:bg-[#EFBAC6]/30 border border-[#74243D]/40 dark:border-[#EFBAC6]/50" />
            </div>
          </div>
        </div>

        {/* Companion mobile view */}
        <div
          className={`absolute right-3 sm:right-6 bottom-3 rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#74243D]/45 dark:border-[#EFBAC6]/50 shadow-card ${
            compact ? "w-14 h-20 p-1.5" : "w-20 h-28 p-2.5"
          } flex flex-col justify-between`}
        >
          <div className="w-5 h-1 rounded-full bg-[#DFCBC5] dark:bg-[#65404D] mx-auto" />
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-[#C87D55]/45 dark:bg-[#EFBAC6]/40" />
            <div className="h-1.5 w-3/4 rounded bg-[#DFCBC5] dark:bg-[#65404D]" />
          </div>
          <div className="h-3 w-full rounded bg-[#74243D] dark:bg-[#FFF1E8]" />
        </div>
      </div>
    </div>
  );
};

/**
 * 2. Apps & Custom Software:
 * Modular cream workspace panels with warm rose and maroon indicators.
 */
export const AppServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <div
      className={`relative w-full rounded-2xl bg-[#F2E2D6] dark:bg-[#24141C] border border-[#DFCBC5] dark:border-[#65404D] overflow-hidden ${
        compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
      }`}
      aria-hidden="true"
    >
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className={`w-full max-w-[330px] grid grid-cols-12 gap-3 items-stretch ${compact ? "h-32" : "h-44"}`}>
          <div className="col-span-3 rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] p-2.5 flex flex-col justify-between">
            <div className="w-6 h-6 rounded-lg bg-[#74243D]/15 dark:bg-[#EFBAC6]/20 border border-[#74243D]/40 dark:border-[#EFBAC6]/50" />
            <div className="space-y-2">
              <div className="h-2 w-full rounded-full bg-[#74243D]/70 dark:bg-[#FFF1E8]/75" />
              <div className="h-2 w-4/5 rounded-full bg-[#DFCBC5] dark:bg-[#65404D]" />
              <div className="h-2 w-full rounded-full bg-[#DFCBC5] dark:bg-[#65404D]" />
            </div>
          </div>

          <div className="col-span-9 flex flex-col gap-2.5">
            <div className="flex-1 rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] p-3 flex items-center justify-between">
              <div className="space-y-1.5 flex-1">
                <div className="h-2.5 w-2/3 rounded-full bg-[#2B191F]/80 dark:bg-[#FFF1E8]/85" />
                <div className="h-2 w-1/2 rounded-full bg-[#665057]/35 dark:bg-[#D3B9BF]/35" />
              </div>
              <div className="w-7 h-7 rounded-full bg-[#74243D]/15 dark:bg-[#EFBAC6]/20 border border-[#74243D]/45 dark:border-[#EFBAC6]/50 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#74243D] dark:bg-[#FFF1E8]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 flex-1">
              <div className="rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] p-2.5 flex flex-col justify-end">
                <div className="h-2 w-3/4 rounded-full bg-[#C87D55] dark:bg-[#EFBAC6]" />
              </div>
              <div className="rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] p-2.5 flex flex-col justify-end">
                <div className="h-2 w-2/3 rounded-full bg-[#DFCBC5] dark:bg-[#65404D]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 3. Automation & Integrations:
 * Connected nodes showing enquiry routing in maroon & warm beige tones.
 */
export const AutomationServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <div
      className={`relative w-full rounded-2xl bg-[#F2E2D6] dark:bg-[#24141C] border border-[#DFCBC5] dark:border-[#65404D] overflow-hidden ${
        compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
      }`}
      aria-hidden="true"
    >
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="relative w-full max-w-[330px] flex items-center justify-between gap-2">
          <svg
            className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-4 w-[calc(100%-4rem)] pointer-events-none"
            viewBox="0 0 200 10"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="0" y1="5" x2="200" y2="5" stroke="#C87D55" strokeWidth="2" />
          </svg>

          <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] shadow-subtle flex flex-col items-center justify-center gap-1.5">
            <div className="w-6 h-6 rounded-lg bg-[#C87D55]/30 dark:bg-[#EFBAC6]/25 border border-[#74243D]/40 dark:border-[#EFBAC6]/50" />
            <div className="h-1.5 w-8 rounded-full bg-[#665057]/45 dark:bg-[#D3B9BF]/45" />
          </div>

          <div className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#74243D] dark:border-[#EFBAC6] shadow-card flex flex-col items-center justify-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#74243D] dark:bg-[#FFF1E8] flex items-center justify-center">
              <div className="w-3 h-3 rounded-sm bg-white dark:bg-[#37101E] rotate-45" />
            </div>
            <div className="h-1.5 w-10 rounded-full bg-[#2B191F]/70 dark:bg-[#FFF1E8]/75" />
          </div>

          <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] shadow-subtle flex flex-col items-center justify-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-[#74243D]/15 dark:bg-[#EFBAC6]/25 border border-[#74243D]/45 dark:border-[#EFBAC6]/50 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#74243D] dark:bg-[#FFF1E8]" />
            </div>
            <div className="h-1.5 w-8 rounded-full bg-[#665057]/45 dark:bg-[#D3B9BF]/45" />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 4. AI Agents & RAG Systems:
 * Document stack connected to an assistant response card with warm beige & maroon styling.
 */
export const AiServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <div
      className={`relative w-full rounded-2xl bg-[#F2E2D6] dark:bg-[#24141C] border border-[#DFCBC5] dark:border-[#65404D] overflow-hidden ${
        compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
      }`}
      aria-hidden="true"
    >
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="w-full max-w-[330px] flex items-center justify-between gap-3">
          <div className="relative w-20 h-24 sm:w-24 sm:h-28 flex items-center justify-center">
            <div className="absolute w-16 h-20 rounded-xl bg-[#F8EDE4] dark:bg-[#1C1117] border border-[#DFCBC5] dark:border-[#65404D] -translate-x-2 -translate-y-2" />
            <div className="absolute w-16 h-20 rounded-xl bg-[#FFFAF6] dark:bg-[#24141C] border border-[#DFCBC5] dark:border-[#65404D]" />
            <div className="relative w-16 h-20 rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#74243D]/55 dark:border-[#EFBAC6]/55 translate-x-2 translate-y-2 p-2.5 flex flex-col justify-center gap-1.5 shadow-card">
              <div className="h-1.5 w-full rounded-full bg-[#74243D] dark:bg-[#FFF1E8]" />
              <div className="h-1.5 w-3/4 rounded-full bg-[#C87D55] dark:bg-[#EFBAC6]" />
              <div className="h-1.5 w-5/6 rounded-full bg-[#DFCBC5] dark:bg-[#65404D]" />
            </div>
          </div>

          <div className="h-0.5 flex-1 bg-[#C87D55] dark:bg-[#EFBAC6] rounded-full" />

          <div className="w-28 sm:w-32 rounded-2xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#74243D]/55 dark:border-[#EFBAC6]/55 p-3 sm:p-3.5 shadow-card space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-2.5 h-2.5 rounded-full bg-[#74243D] dark:bg-[#FFF1E8]" />
              <span className="h-1.5 w-10 rounded-full bg-[#C87D55] dark:bg-[#EFBAC6]" />
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-2 w-full rounded-full bg-[#2B191F]/80 dark:bg-[#FFF1E8]/85" />
              <div className="h-2 w-4/5 rounded-full bg-[#665057]/40 dark:bg-[#D3B9BF]/40" />
            </div>
            <div className="pt-1 flex justify-end">
              <span className="h-2 w-8 rounded-full bg-[#74243D]/35 dark:bg-[#EFBAC6]/45" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
