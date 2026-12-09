import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Search, MessageSquareText, Workflow, Wrench, UserCheck, ArrowRight, RotateCcw } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

/**
 * Prominent Dual-Path AI Capabilities Diagram for the Homepage:
 * Path 1: Approved knowledge -> Relevant information -> Useful answer
 * Path 2: Business request -> Connected tools -> Action or human review
 */
export const AiCapabilitiesDiagram: React.FC = () => {
  const { containerRef, step, prefersReducedMotion, replay } = useArtworkPlayback(3, 900);

  return (
    <div
      ref={containerRef}
      className="relative rounded-3xl bg-[#0B1124] border border-[#D9E1F1] dark:border-[#2B3853] p-5 sm:p-8 shadow-artwork overflow-hidden"
    >
      {/* Ambient Illumination */}
      <div
        aria-hidden="true"
        className="absolute -top-20 left-1/4 w-60 h-60 rounded-full bg-[#635BFF]/18 blur-[70px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 right-1/4 w-60 h-60 rounded-full bg-[#62DDEB]/15 blur-[70px] pointer-events-none"
      />

      <div className="relative z-10 space-y-6">
        {/* Path 1: Knowledge Search */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#62DDEB] uppercase tracking-wider">
              Knowledge Assistant Path
            </span>
            <button
              type="button"
              onClick={replay}
              className="inline-flex items-center gap-1 text-[11px] text-[#B6C2D9]/80 hover:text-[#F4F7FF] transition-colors focus-ring rounded px-1.5 py-0.5"
              aria-label="Replay AI capabilities diagram"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-2.5 md:gap-2 items-center">
            <motion.div
              animate={{
                borderColor: step >= 1 ? "rgba(98, 221, 235, 0.55)" : "#2B3853",
              }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              className="p-3.5 rounded-xl bg-[#10172A] border border-[#2B3853] flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-[#62DDEB]/15 border border-[#62DDEB]/35 flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4 text-[#62DDEB]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#F4F7FF]">
                Approved knowledge
              </span>
            </motion.div>

            <div className="hidden md:flex justify-center text-[#62DDEB]/70">
              <ArrowRight className="w-4 h-4" />
            </div>

            <motion.div
              animate={{
                borderColor: step >= 2 ? "rgba(98, 221, 235, 0.65)" : "#2B3853",
              }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              className="p-3.5 rounded-xl bg-[#151E33] border border-[#2B3853] flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-[#62DDEB]/15 border border-[#62DDEB]/35 flex items-center justify-center shrink-0">
                <Search className="w-4 h-4 text-[#62DDEB]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#F4F7FF]">
                Relevant information
              </span>
            </motion.div>

            <div className="hidden md:flex justify-center text-[#62DDEB]/70">
              <ArrowRight className="w-4 h-4" />
            </div>

            <motion.div
              animate={{
                borderColor: step >= 3 || prefersReducedMotion ? "rgba(98, 221, 235, 0.8)" : "#2B3853",
              }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              className="p-3.5 rounded-xl bg-[#1A2540] border border-[#2B3853] flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-[#62DDEB]/20 border border-[#62DDEB]/50 flex items-center justify-center shrink-0">
                <MessageSquareText className="w-4 h-4 text-[#62DDEB]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#F4F7FF]">
                Useful answer
              </span>
            </motion.div>
          </div>
        </div>

        {/* Subtle divider */}
        <div className="h-px bg-[#2B3853]/70" />

        {/* Path 2: Tool Action & Human Review */}
        <div className="space-y-2.5">
          <span className="text-xs font-semibold text-[#A5B4FC] uppercase tracking-wider block">
            AI Agent & Workflow Path
          </span>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-2.5 md:gap-2 items-center">
            <motion.div
              animate={{
                borderColor: step >= 1 ? "rgba(99, 91, 255, 0.55)" : "#2B3853",
              }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              className="p-3.5 rounded-xl bg-[#10172A] border border-[#2B3853] flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-[#635BFF]/20 border border-[#635BFF]/45 flex items-center justify-center shrink-0">
                <Workflow className="w-4 h-4 text-[#A5B4FC]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#F4F7FF]">
                Business request
              </span>
            </motion.div>

            <div className="hidden md:flex justify-center text-[#A5B4FC]/70">
              <ArrowRight className="w-4 h-4" />
            </div>

            <motion.div
              animate={{
                borderColor: step >= 2 ? "rgba(99, 91, 255, 0.65)" : "#2B3853",
              }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              className="p-3.5 rounded-xl bg-[#151E33] border border-[#2B3853] flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-[#635BFF]/20 border border-[#635BFF]/45 flex items-center justify-center shrink-0">
                <Wrench className="w-4 h-4 text-[#A5B4FC]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#F4F7FF]">
                Connected tools
              </span>
            </motion.div>

            <div className="hidden md:flex justify-center text-[#A5B4FC]/70">
              <ArrowRight className="w-4 h-4" />
            </div>

            <motion.div
              animate={{
                borderColor: step >= 3 || prefersReducedMotion ? "rgba(99, 91, 255, 0.85)" : "#2B3853",
              }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              className="p-3.5 rounded-xl bg-[#1A2540] border border-[#2B3853] flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-[#635BFF]/25 border border-[#635BFF]/60 flex items-center justify-center shrink-0">
                <UserCheck className="w-4 h-4 text-[#A5B4FC]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#F4F7FF]">
                Action or human review
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiCapabilitiesDiagram;

