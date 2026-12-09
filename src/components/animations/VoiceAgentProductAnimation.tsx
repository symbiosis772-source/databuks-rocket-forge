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
      className="rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] bg-[#FFFCF8] dark:bg-[#2D2025] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#DDC7C1] dark:border-[#50363F]">
        <div className="flex items-center gap-2">
          <Mic className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB]" />
          <span className="text-xs font-bold text-[#302125] dark:text-[#FFF5EE]">
            Customizable Voice Conversation Flow
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F1E2D6] dark:bg-[#24191D] text-[#70283D] dark:text-[#F0D5C4] border border-[#DDC7C1] dark:border-[#50363F]">
            Concept preview
          </span>
          <button
            type="button"
            onClick={replay}
            className="p-1.5 rounded-lg text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] hover:bg-[#F1E2D6] dark:hover:bg-[#24191D] transition-colors focus-ring"
            title="Replay conversation"
            aria-label="Replay Voice Agent preview"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Warm Beige & Maroon Stage */}
      <div className="relative bg-[#F1E2D6]/70 dark:bg-[#24191D] rounded-xl p-4 sm:p-5 border border-[#DDC7C1] dark:border-[#50363F] space-y-4 overflow-hidden">
        {/* Waveform Visualization */}
        <div className="p-4 rounded-xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] flex flex-col items-center justify-center space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#705D60] dark:text-[#D1BDBF]">
            <Volume2 className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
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
                    ? "bg-[#70283D] dark:bg-[#F0D5C4]"
                    : "bg-[#C58F95] dark:bg-[#D6A0AB]"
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
            className="p-3 rounded-xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] text-xs space-y-1"
          >
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#70283D] dark:text-[#D6A0AB]">
              <span>Caller question (sample)</span>
            </div>
            <p className="text-[#302125] dark:text-[#FFF5EE]">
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
            className="p-3 rounded-xl bg-[#FBF3EB] dark:bg-[#191214] border border-[#DDC7C1] dark:border-[#50363F] text-xs space-y-1"
          >
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#705D60] dark:text-[#D1BDBF]">
              <span>Voice assistant response (sample)</span>
            </div>
            <p className="text-[#302125] dark:text-[#FFF5EE]">
              &ldquo;Tuesday afternoon has open slots. Would 2:00 PM work for your team, or would you prefer to speak with a specialist first?&rdquo;
            </p>
          </motion.div>

          <motion.div
            initial={false}
            animate={{
              opacity: step >= 4 || prefersReducedMotion ? 1 : 0.55,
            }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="p-3 rounded-xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#70283D]/55 dark:border-[#D6A0AB]/60 flex items-center justify-between text-xs shadow-subtle"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0" />
              <span className="font-bold text-[#302125] dark:text-[#FFF5EE]">
                Summary recorded & passed to team
              </span>
            </div>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#70283D] text-white dark:bg-[#F0D5C4] dark:text-[#30101A]">
              Settled
            </span>
          </motion.div>
        </div>
      </div>

      <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] text-center">
        Concept preview: Customisation options are discussed and configured around your business conversations.
      </p>
    </div>
  );
};

export default VoiceAgentProductAnimation;
