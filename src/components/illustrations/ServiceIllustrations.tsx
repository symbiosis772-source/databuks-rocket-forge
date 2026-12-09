import React from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

interface IllustrationProps {
  compact?: boolean;
  appViewMode?: "portal" | "dashboard";
}

/**
 * 1. Website Development:
 * Desktop and companion mobile website composition with one brief mobile reveal.
 */
export const WebsiteServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  const { containerRef, prefersReducedMotion, step } = useArtworkPlayback(1, 350);

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-2xl bg-[#FAF8F3] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59] overflow-hidden ${compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
        }`}
      aria-hidden="true"
    >
      <div className="relative z-10 h-full flex items-center justify-center">
        <div
          className={`w-[86%] max-w-[340px] rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] shadow-card overflow-hidden ${compact ? "p-3" : "p-5"
            }`}
        >
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#D6DDEA] dark:border-[#313C59]">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D6DDEA] dark:bg-[#313C59]" />
              <span className="w-2 h-2 rounded-full bg-[#D6DDEA] dark:bg-[#313C59]" />
              <span className="w-2 h-2 rounded-full bg-[#3D429D] dark:bg-[#C8CBFF]" />
            </div>
            <div className="h-2 w-12 rounded-full bg-[#3D429D]/25 dark:bg-[#C8CBFF]/30" />
          </div>

          <div className="grid grid-cols-12 gap-3 items-center">
            <div className="col-span-7 space-y-2">
              <div className="h-2.5 w-full rounded-full bg-[#14182A]/80 dark:bg-[#FAF8F3]/85" />
              <div className="h-2 w-4/5 rounded-full bg-[#505B72]/40 dark:bg-[#B8C3DC]/40" />
              <div className="pt-1">
                <div className="inline-block h-5 w-16 rounded-md bg-[#3D429D] dark:bg-[#C8CBFF]" />
              </div>
            </div>
            <div className="col-span-5 aspect-[4/3] rounded-lg bg-[#FAF8F3] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59] flex items-center justify-center">
              <div className="w-7 h-7 rounded-lg bg-[#3D429D]/20 dark:bg-[#C8CBFF]/20 border border-[#3D429D]/40 dark:border-[#C8CBFF]/50" />
            </div>
          </div>
        </div>

        {/* Companion mobile frame with one brief entrance reveal */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.7, y: 8 }}
          animate={{ opacity: step >= 1 || prefersReducedMotion ? 1 : 0.7, y: 0 }}
          transition={{ duration: 0.4, ease: MOTION_EASE }}
          className={`absolute right-3 sm:right-6 bottom-3 rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#3D429D]/50 dark:border-[#C8CBFF]/55 shadow-card ${compact ? "w-14 h-20 p-1.5" : "w-20 h-28 p-2.5"
            } flex flex-col justify-between`}
        >
          <div className="w-5 h-1 rounded-full bg-[#D6DDEA] dark:bg-[#313C59] mx-auto" />
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-[#3D429D]/30 dark:bg-[#C8CBFF]/30" />
            <div className="h-1.5 w-3/4 rounded bg-[#D6DDEA] dark:bg-[#313C59]" />
          </div>
          <div className="h-3 w-full rounded bg-[#3D429D] dark:bg-[#C8CBFF]" />
        </motion.div>
      </div>
    </div>
  );
};

/**
 * 2. Apps & Custom Software:
 * Supports primary application view and secondary operational view crossfade.
 */
export const AppServiceIllustration: React.FC<IllustrationProps> = ({
  compact = false,
  appViewMode = "portal",
}) => {
  return (
    <div
      className={`relative w-full rounded-2xl bg-[#FAF8F3] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59] overflow-hidden ${compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
        }`}
      aria-hidden="true"
    >
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className={`w-full max-w-[360px] grid grid-cols-12 gap-3 items-stretch ${compact ? "h-32" : "h-44"} transition-opacity duration-200`}>
          <div className="col-span-3 rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] p-2.5 flex flex-col justify-between">
            <div className="w-6 h-6 rounded-lg bg-[#3D429D]/15 dark:bg-[#C8CBFF]/20 border border-[#3D429D]/40 dark:border-[#C8CBFF]/50" />
            <div className="space-y-2">
              <div className={`h-2 rounded-full transition-all duration-200 ${appViewMode === "portal" ? "w-full bg-[#3D429D] dark:bg-[#C8CBFF]" : "w-4/5 bg-[#D6DDEA] dark:bg-[#313C59]"}`} />
              <div className={`h-2 rounded-full transition-all duration-200 ${appViewMode === "dashboard" ? "w-full bg-[#3D429D] dark:bg-[#C8CBFF]" : "w-4/5 bg-[#D6DDEA] dark:bg-[#313C59]"}`} />
              <div className="h-2 w-full rounded-full bg-[#D6DDEA] dark:bg-[#313C59]" />
            </div>
          </div>

          <div className="col-span-9 flex flex-col gap-2.5">
            <div className="flex-1 rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] p-3 flex items-center justify-between">
              <div className="space-y-1.5 flex-1">
                <div className={`h-2.5 rounded-full bg-[#14182A]/80 dark:bg-[#FAF8F3]/85 transition-all duration-200 ${appViewMode === "portal" ? "w-2/3" : "w-1/2"}`} />
                <div className="h-2 w-1/2 rounded-full bg-[#505B72]/35 dark:bg-[#B8C3DC]/35" />
              </div>
              <div className="w-7 h-7 rounded-full bg-[#3D429D]/15 dark:bg-[#C8CBFF]/20 border border-[#3D429D]/45 dark:border-[#C8CBFF]/50 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#3D429D] dark:bg-[#C8CBFF]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 flex-1">
              <div className={`rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border p-2.5 flex flex-col justify-end transition-colors duration-200 ${appViewMode === "dashboard" ? "border-[#3D429D] dark:border-[#C8CBFF]" : "border-[#D6DDEA] dark:border-[#313C59]"}`}>
                <div className="h-2 w-3/4 rounded-full bg-[#3D429D] dark:bg-[#C8CBFF]" />
              </div>
              <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] p-2.5 flex flex-col justify-end">
                <div className="h-2 w-2/3 rounded-full bg-[#D6DDEA] dark:bg-[#313C59]" />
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
 * Connected nodes across wide horizontal flow (stacks on phones) with one-time highlight & replay.
 */
export const AutomationServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  const { containerRef, step, prefersReducedMotion, replay } = useArtworkPlayback(3, 600);

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-2xl bg-[#FAF8F3] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59] overflow-hidden ${compact ? "h-44 p-4" : "p-6 sm:p-8"
        }`}
    >
      {!compact && (
        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={replay}
            aria-label="Replay automation workflow"
            title="Replay automation workflow"
            className="inline-flex items-center justify-center w-7 h-7 text-[#505B72] dark:text-[#B8C3DC] hover:text-[#3D429D] dark:hover:text-[#C8CBFF] border border-[#D6DDEA] dark:border-[#313C59] rounded-lg focus-ring"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 py-2" aria-hidden="true">
        {[0, 1, 2].map((nodeIdx) => {
          const active = step >= nodeIdx + 1 || prefersReducedMotion;
          return (
            <React.Fragment key={nodeIdx}>
              <div
                className={`w-full sm:w-28 h-20 rounded-2xl border transition-colors duration-300 flex flex-col items-center justify-center gap-2 ${active
                    ? "bg-[#FFFFFF] dark:bg-[#1E253C] border-[#3D429D] dark:border-[#C8CBFF]"
                    : "bg-[#FFFFFF]/70 dark:bg-[#1E253C]/70 border-[#D6DDEA] dark:border-[#313C59]"
                  }`}
              >
                <div className={`w-6 h-6 rounded-lg border flex items-center justify-center ${active
                    ? "bg-[#3D429D] dark:bg-[#C8CBFF] border-transparent"
                    : "bg-[#FAF8F3] dark:bg-[#14182A] border-[#D6DDEA] dark:border-[#313C59]"
                  }`}>
                  <div className={`w-2 h-2 rounded-full ${active ? "bg-[#FAF8F3] dark:bg-[#14182A]" : "bg-[#505B72]/40"}`} />
                </div>
                <div className="h-1.5 w-10 rounded-full bg-[#505B72]/40 dark:bg-[#B8C3DC]/40" />
              </div>

              {nodeIdx < 2 && (
                <div
                  className={`w-0.5 h-5 sm:w-10 sm:h-0.5 transition-colors duration-300 rounded-full ${step >= nodeIdx + 2 || prefersReducedMotion
                      ? "bg-[#3D429D] dark:bg-[#C8CBFF]"
                      : "bg-[#D6DDEA] dark:bg-[#313C59]"
                    }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

/**
 * 4. AI Agents & RAG Systems:
 * Split view of question/task on left and retrieved sources + grounded result on right.
 */
export const AiServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  const { containerRef, step, prefersReducedMotion } = useArtworkPlayback(2, 550);

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-2xl bg-[#FAF8F3] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59] overflow-hidden ${compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
        }`}
      aria-hidden="true"
    >
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="w-full max-w-[360px] flex items-center justify-between gap-4">
          {/* Task / Document stack */}
          <div className="relative w-20 h-24 sm:w-24 sm:h-28 flex items-center justify-center">
            <div className="absolute w-16 h-20 rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] -translate-x-2 -translate-y-2" />
            <div className="relative w-16 h-20 rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#3D429D]/60 dark:border-[#C8CBFF]/60 translate-x-1 translate-y-1 p-2.5 flex flex-col justify-center gap-1.5 shadow-card">
              <div className="h-1.5 w-full rounded-full bg-[#3D429D] dark:bg-[#FAF8F3]" />
              <div className="h-1.5 w-3/4 rounded-full bg-[#3D429D] dark:bg-[#C8CBFF]" />
              <div className="h-1.5 w-5/6 rounded-full bg-[#D6DDEA] dark:bg-[#313C59]" />
            </div>
          </div>

          <div
            className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${step >= 1 || prefersReducedMotion ? "bg-[#3D429D] dark:bg-[#C8CBFF]" : "bg-[#D6DDEA] dark:bg-[#313C59]"
              }`}
          />

          {/* Result card */}
          <div
            className={`w-32 sm:w-36 rounded-2xl bg-[#FFFFFF] dark:bg-[#1E253C] border p-3.5 shadow-card space-y-2 transition-all duration-300 ${step >= 2 || prefersReducedMotion
                ? "border-[#3D429D] dark:border-[#C8CBFF] opacity-100"
                : "border-[#D6DDEA] dark:border-[#313C59] opacity-85"
              }`}
          >
            <div className="flex items-center justify-between">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3D429D] dark:bg-[#C8CBFF]" />
              <span className="h-1.5 w-10 rounded-full bg-[#3D429D]/35 dark:bg-[#C8CBFF]/45" />
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-2 w-full rounded-full bg-[#202640]/85 dark:bg-[#FAF8F3]/90" />
              <div className="h-2 w-4/5 rounded-full bg-[#505B72]/45 dark:bg-[#B8C3DC]/45" />
            </div>
            <div className="pt-1 flex justify-end">
              <span className="h-2 w-8 rounded-full bg-[#3D429D] dark:bg-[#C8CBFF]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
