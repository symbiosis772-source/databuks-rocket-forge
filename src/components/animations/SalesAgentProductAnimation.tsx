import React from "react";
import { motion } from "framer-motion";
import { Bot, CheckCircle2, RotateCcw } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

export const SalesAgentProductAnimation: React.FC = () => {
  const { containerRef, step, prefersReducedMotion, replay } = useArtworkPlayback(4, 900);

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-[#DDC7C1] dark:border-[#50363F] bg-[#FFFCF8] dark:bg-[#2D2025] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#DDC7C1] dark:border-[#50363F]">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB]" />
          <span className="text-xs font-bold text-[#302125] dark:text-[#FFF5EE]">
            Sales Agent Conversation & Handover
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
            title="Replay preview"
            aria-label="Replay Sales Agent preview"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Warm Beige & Maroon Preview Stage */}
      <div className="relative bg-[#F1E2D6]/70 dark:bg-[#24191D] rounded-xl p-4 sm:p-5 border border-[#DDC7C1] dark:border-[#50363F] space-y-3 overflow-hidden">
        <motion.div
          initial={false}
          animate={{ opacity: step >= 1 || step === 0 || prefersReducedMotion ? 1 : 0.5 }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="flex items-start gap-2.5 max-w-sm"
        >
          <div className="w-6 h-6 rounded-full bg-[#70283D] dark:bg-[#F0D5C4] text-white dark:text-[#30101A] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            V
          </div>
          <div className="p-3 rounded-xl rounded-tl-none bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] text-xs text-[#302125] dark:text-[#FFF5EE]">
            &ldquo;We're looking to set up an online ordering portal for our customers.&rdquo;
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{
            opacity: step >= 2 || prefersReducedMotion ? 1 : 0.5,
            y: step >= 2 || prefersReducedMotion ? 0 : 4,
          }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="flex items-start gap-2.5 max-w-sm ml-auto flex-row-reverse"
        >
          <div className="w-6 h-6 rounded-full bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#C58F95] dark:border-[#D6A0AB] flex items-center justify-center shrink-0 mt-0.5">
            <Bot className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
          </div>
          <div className="p-3 rounded-xl rounded-tr-none bg-[#FBF3EB] dark:bg-[#191214] border border-[#DDC7C1] dark:border-[#50363F] text-xs text-[#302125] dark:text-[#FFF5EE]">
            &ldquo;Thanks for reaching out! Roughly when are you hoping to launch, and should ordering connect with an existing inventory list?&rdquo;
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{
            opacity: step >= 3 || prefersReducedMotion ? 1 : 0.5,
            y: step >= 3 || prefersReducedMotion ? 0 : 4,
          }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="flex items-start gap-2.5 max-w-sm"
        >
          <div className="w-6 h-6 rounded-full bg-[#70283D] dark:bg-[#F0D5C4] text-white dark:text-[#30101A] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            V
          </div>
          <div className="p-3 rounded-xl rounded-tl-none bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] text-xs text-[#302125] dark:text-[#FFF5EE]">
            &ldquo;Ideally within the next two months, and yes, we track stock in Google Sheets right now.&rdquo;
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{
            opacity: step >= 4 || prefersReducedMotion ? 1 : 0.55,
          }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="p-3.5 rounded-xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#70283D]/55 dark:border-[#D6A0AB]/60 space-y-2 shadow-subtle"
        >
          <div className="flex items-center justify-between text-xs pb-1.5 border-b border-[#DDC7C1] dark:border-[#50363F]">
            <span className="font-bold text-[#70283D] dark:text-[#FFF5EE] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB]" />
              <span>Summary Ready for Team Handover</span>
            </span>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#70283D] text-white dark:bg-[#F0D5C4] dark:text-[#30101A]">
              {step >= 4 || prefersReducedMotion ? "Handed over" : "Preparing"}
            </span>
          </div>
          <div className="text-[11px] text-[#705D60] dark:text-[#D1BDBF] space-y-1">
            <div>• Sample need: Customer ordering portal + inventory link</div>
            <div>• Context collected cleanly for team follow-up</div>
          </div>
        </motion.div>
      </div>

      <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] text-center">
        Illustrative concept showing conversation gathering and team handover.
      </p>
    </div>
  );
};

export default SalesAgentProductAnimation;
