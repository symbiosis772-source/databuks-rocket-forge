import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Search, MessageSquareText, ArrowRight, RotateCcw } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

/**
 * Simple warm beige & maroon diagram:
 * Business knowledge -> Relevant information -> Useful answer
 */
export const AiCapabilitiesDiagram: React.FC = () => {
  const { containerRef, step, prefersReducedMotion, replay } = useArtworkPlayback(3, 700);

  const nodes = [
    {
      num: "01",
      title: "Business knowledge",
      detail: "Approved guides, manuals and company documentation",
      icon: BookOpen,
    },
    {
      num: "02",
      title: "Relevant information",
      detail: "Matching sections retrieved inside set permissions",
      icon: Search,
    },
    {
      num: "03",
      title: "Useful answer",
      detail: "Clear reply with links back to the source material",
      icon: MessageSquareText,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] p-5 sm:p-7 shadow-card space-y-5"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#DDC7C1] dark:border-[#50363F]">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB]">
          How Knowledge Systems Work
        </span>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1 text-xs text-[#705D60] dark:text-[#D1BDBF] hover:text-[#70283D] dark:hover:text-[#FFF5EE] transition-colors focus-ring rounded px-1.5 py-0.5"
          aria-label="Replay diagram"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 md:gap-2.5 items-stretch md:items-center">
        {nodes.map((node, idx) => {
          const Icon = node.icon;
          const active = step >= idx + 1 || prefersReducedMotion;
          return (
            <React.Fragment key={node.num}>
              <motion.div
                initial={false}
                animate={{
                  opacity: active ? 1 : 0.65,
                }}
                transition={{ duration: 0.35, ease: MOTION_EASE }}
                className={`p-4 sm:p-5 rounded-xl border transition-colors duration-200 flex flex-col justify-between space-y-2.5 ${
                  active
                    ? "bg-[#FBF3EB] dark:bg-[#24191D] border-[#70283D]/55 dark:border-[#D6A0AB]/65"
                    : "bg-[#FBF3EB]/60 dark:bg-[#191214] border-[#DDC7C1] dark:border-[#50363F]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-[#70283D]/10 dark:bg-[#D6A0AB]/15 border border-[#C58F95]/40 dark:border-[#D6A0AB]/30 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#70283D] dark:text-[#F0D5C4]" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#C58F95] dark:text-[#D6A0AB]">
                    {node.num}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#302125] dark:text-[#FFF5EE]">
                    {node.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#705D60] dark:text-[#D1BDBF] mt-1 leading-relaxed">
                    {node.detail}
                  </p>
                </div>
              </motion.div>

              {idx < nodes.length - 1 && (
                <div className="hidden md:flex justify-center text-[#70283D] dark:text-[#D6A0AB]">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default AiCapabilitiesDiagram;
