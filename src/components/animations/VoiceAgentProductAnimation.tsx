import React from "react";
import { motion } from "framer-motion";
import { Mic, CheckCircle2, RotateCcw, Volume2 } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

export const VoiceAgentProductAnimation: React.FC = () => {
  const { containerRef, step, isSettled, isPaused, prefersReducedMotion, replay } =
    useArtworkPlayback(4, 900);

  const waveformBars = [14, 28, 42, 22, 46, 30, 18, 40, 52, 34, 20, 44, 24, 14];
  const waveActive = !prefersReducedMotion && !isPaused && !isSettled && step >= 1;

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-[#DFCBC5] dark:border-[#65404D] bg-[#FFFAF6] dark:bg-[#2C1721] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#DFCBC5] dark:border-[#65404D]">
        <div className="flex items-center gap-2">
          <Mic className="w-4 h-4 text-[#74243D] dark:text-[#EFBAC6]" />
          <span className="text-xs font-bold text-[#2B191F] dark:text-[#FFF1E8]">
            Customizable Voice Conversation Flow
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F2E2D6] dark:bg-[#24141C] text-[#74243D] dark:text-[#FFF1E8] border border-[#DFCBC5] dark:border-[#65404D]">
            Concept preview
          </span>
          <button
            type="button"
            onClick={replay}
            className="p-1.5 rounded-lg text-[#665057] dark:text-[#D3B9BF] hover:text-[#74243D] dark:hover:text-[#FFF1E8] hover:bg-[#F2E2D6] dark:hover:bg-[#24141C] transition-colors focus-ring"
            title="Replay conversation"
            aria-label="Replay Voice Agent preview"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Warm Beige & Maroon Stage */}
      <div className="relative bg-[#F2E2D6]/70 dark:bg-[#24141C] rounded-xl p-4 sm:p-5 border border-[#DFCBC5] dark:border-[#65404D] space-y-4 overflow-hidden">
        {/* Waveform Visualization */}
        <div className="p-4 rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] flex flex-col items-center justify-center space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#665057] dark:text-[#D3B9BF]">
            <Volume2 className="w-3.5 h-3.5 text-[#74243D] dark:text-[#EFBAC6]" />
            <span>
              {waveActive ? "Sample voice interaction active" : "Conversation completed"}
            </span>
          </div>

          <div className="flex items-center justify-center gap-1.5 h-12 w-full max-w-xs" aria-hidden="true">
            {waveformBars.map((height, idx) => (
              <motion.div
                key={idx}
                animate={
                  waveActive
                    ? {
                        height: [12, height, 14],
                        opacity: [0.55, 1, 0.6],
                      }
                    : { height: Math.max(10, Math.round(height * 0.42)), opacity: 0.75 }
                }
                transition={{
                  repeat: waveActive ? Infinity : 0,
                  repeatType: "reverse",
                  duration: 0.5 + (idx % 4) * 0.12,
                  delay: idx * 0.04,
                }}
                className={`w-1.5 rounded-full ${
                  idx % 2 === 0
                    ? "bg-[#74243D] dark:bg-[#FFF1E8]"
                    : "bg-[#C87D55] dark:bg-[#EFBAC6]"
                }`}
                style={{
                  height: prefersReducedMotion ? Math.max(10, Math.round(height * 0.42)) : undefined,
                }}
              />
            ))}
          </div>
        </div>

        {/* Sample Conversation Steps */}
        <div className="space-y-2.5">
          <motion.div
            initial={false}
            animate={{ opacity: step >= 1 || step === 0 || prefersReducedMotion ? 1 : 0.5 }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="p-3 rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] text-xs space-y-1"
          >
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#74243D] dark:text-[#EFBAC6]">
              <span>Caller question (sample)</span>
            </div>
            <p className="text-[#2B191F] dark:text-[#FFF1E8]">
              &ldquo;Hi, I'd like to book an appointment for a product walkthrough next Tuesday.&rdquo;
            </p>
          </motion.div>

          <motion.div
            initial={false}
            animate={{
              opacity: step >= 2 || prefersReducedMotion ? 1 : 0.5,
              y: step >= 2 || prefersReducedMotion ? 0 : 4,
            }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="p-3 rounded-xl bg-[#F8EDE4] dark:bg-[#1C1117] border border-[#DFCBC5] dark:border-[#65404D] text-xs space-y-1"
          >
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#665057] dark:text-[#D3B9BF]">
              <span>Voice assistant response (sample)</span>
            </div>
            <p className="text-[#2B191F] dark:text-[#FFF1E8]">
              &ldquo;Tuesday afternoon has open slots. Would 2:00 PM work for your team, or would you prefer to speak with a specialist first?&rdquo;
            </p>
          </motion.div>

          <motion.div
            initial={false}
            animate={{
              opacity: step >= 4 || prefersReducedMotion ? 1 : 0.55,
            }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="p-3 rounded-xl bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#74243D]/55 dark:border-[#EFBAC6]/60 flex items-center justify-between text-xs shadow-subtle"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#74243D] dark:text-[#EFBAC6] shrink-0" />
              <span className="font-bold text-[#2B191F] dark:text-[#FFF1E8]">
                Summary recorded & passed to team
              </span>
            </div>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#74243D] text-white dark:bg-[#FFF1E8] dark:text-[#37101E]">
              Settled
            </span>
          </motion.div>
        </div>
      </div>

      <p className="text-xs text-[#665057] dark:text-[#D3B9BF] text-center">
        Concept preview: Customisation options are discussed and configured around your business conversations.
      </p>
    </div>
  );
};

export default VoiceAgentProductAnimation;
