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
      className="rounded-3xl border border-[#D9E1F1] dark:border-[#2B3853] bg-[#FFFFFF] dark:bg-[#151E33] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#D9E1F1] dark:border-[#2B3853]">
        <div className="flex items-center gap-2">
          <Mic className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB]" />
          <span className="text-xs font-bold text-[#15203A] dark:text-[#F4F7FF]">
            Customizable Voice Conversation Flow
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EDF1FC] dark:bg-[#10172A] text-[#5146E5] dark:text-[#62DDEB] border border-[#D9E1F1] dark:border-[#2B3853]">
            Concept preview
          </span>
          <button
            type="button"
            onClick={replay}
            className="p-1.5 rounded-lg text-[#52617B] dark:text-[#B6C2D9] hover:text-[#15203A] dark:hover:text-[#F4F7FF] hover:bg-[#EDF1FC] dark:hover:bg-[#10172A] transition-colors focus-ring"
            title="Replay conversation"
            aria-label="Replay Voice Agent preview"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Dimensional Canvas */}
      <div className="relative bg-[#0B1124] rounded-2xl p-4 sm:p-5 border border-[#2B3853] space-y-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-[#62DDEB]/15 blur-[60px] pointer-events-none"
        />

        {/* Luminous Waveform Bar Visualization (briefly animates, then settles cleanly) */}
        <div className="relative z-10 p-4 rounded-xl bg-[#10172A] border border-[#2B3853] flex flex-col items-center justify-center space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#B6C2D9]">
            <Volume2 className="w-3.5 h-3.5 text-[#62DDEB]" />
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
                  idx % 2 === 0 ? "bg-[#62DDEB]" : "bg-[#635BFF]"
                }`}
                style={{
                  height: prefersReducedMotion ? Math.max(10, Math.round(height * 0.42)) : undefined,
                }}
              />
            ))}
          </div>
        </div>

        {/* Sample Conversation Steps */}
        <div className="relative z-10 space-y-2.5">
          <motion.div
            initial={false}
            animate={{ opacity: step >= 1 || step === 0 || prefersReducedMotion ? 1 : 0.45 }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="p-3 rounded-xl bg-[#151E33] border border-[#2B3853] text-xs space-y-1"
          >
            <div className="flex items-center justify-between text-[10px] font-medium text-[#62DDEB]">
              <span>Caller question (sample)</span>
            </div>
            <p className="text-[#F4F7FF]">
              &ldquo;Hi, I'd like to book an appointment for a product walkthrough next Tuesday.&rdquo;
            </p>
          </motion.div>

          <motion.div
            initial={false}
            animate={{
              opacity: step >= 2 || prefersReducedMotion ? 1 : 0.45,
              y: step >= 2 || prefersReducedMotion ? 0 : 4,
            }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="p-3 rounded-xl bg-[#1A2540] border border-[#3B4C70] text-xs space-y-1"
          >
            <div className="flex items-center justify-between text-[10px] font-medium text-[#A5B4FC]">
              <span>Voice assistant response (sample)</span>
            </div>
            <p className="text-[#F4F7FF]">
              &ldquo;Tuesday afternoon has open slots. Would 2:00 PM work for your team, or would you prefer to speak with a specialist first?&rdquo;
            </p>
          </motion.div>

          <motion.div
            initial={false}
            animate={{
              opacity: step >= 4 || prefersReducedMotion ? 1 : 0.45,
              borderColor:
                step >= 4 || prefersReducedMotion ? "rgba(98, 221, 235, 0.7)" : "#2B3853",
            }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="p-3 rounded-xl bg-[#10172A] border border-[#2B3853] flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#62DDEB] shrink-0" />
              <span className="font-semibold text-[#F4F7FF]">
                Summary recorded & passed to team
              </span>
            </div>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#635BFF] text-white">
              Settled
            </span>
          </motion.div>
        </div>
      </div>

      <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] text-center">
        Concept preview: Customisation options are discussed and configured around your business conversations.
      </p>
    </div>
  );
};

export default VoiceAgentProductAnimation;
