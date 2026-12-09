import React from "react";
import { motion } from "framer-motion";
import { Bot, CheckCircle2, RotateCcw } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

export const SalesAgentProductAnimation: React.FC = () => {
  const { containerRef, step, prefersReducedMotion, replay } = useArtworkPlayback(4, 900);

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-[#D7DFD8] dark:border-[#2F4940] bg-[#FFFEFA] dark:bg-[#12221E] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#D7DFD8] dark:border-[#2F4940]">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA]" />
          <span className="text-xs font-bold text-[#0B1513] dark:text-[#F5F2E9]">
            Sales Agent Conversation & Handover
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EDE9DE] dark:bg-[#0E1B18] text-[#146B58] dark:text-[#F5F2E9] border border-[#D7DFD8] dark:border-[#2F4940]">
            Concept preview
          </span>
          <button
            type="button"
            onClick={replay}
            className="p-1.5 rounded-lg text-[#52605B] dark:text-[#B1C7BE] hover:text-[#146B58] dark:hover:text-[#F5F2E9] hover:bg-[#EDE9DE] dark:hover:bg-[#0E1B18] transition-colors focus-ring"
            title="Replay preview"
            aria-label="Replay Sales Agent preview"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Warm Beige & Maroon Preview Stage */}
      <div className="relative bg-[#EDE9DE]/70 dark:bg-[#0E1B18] rounded-xl p-4 sm:p-5 border border-[#D7DFD8] dark:border-[#2F4940] space-y-3 overflow-hidden">
        <motion.div
          initial={false}
          animate={{ opacity: step >= 1 || step === 0 || prefersReducedMotion ? 1 : 0.5 }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="flex items-start gap-2.5 max-w-sm"
        >
          <div className="w-6 h-6 rounded-full bg-[#146B58] dark:bg-[#F5F2E9] text-white dark:text-[#0B1513] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            V
          </div>
          <div className="p-3 rounded-xl rounded-tl-none bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] text-xs text-[#0B1513] dark:text-[#F5F2E9]">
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
          <div className="w-6 h-6 rounded-full bg-[#FFFEFA] dark:bg-[#12221E] border border-[#146B58] dark:border-[#B3F5DA] flex items-center justify-center shrink-0 mt-0.5">
            <Bot className="w-3.5 h-3.5 text-[#146B58] dark:text-[#B3F5DA]" />
          </div>
          <div className="p-3 rounded-xl rounded-tr-none bg-[#F5F2E9] dark:bg-[#0B1513] border border-[#D7DFD8] dark:border-[#2F4940] text-xs text-[#0B1513] dark:text-[#F5F2E9]">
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
          <div className="w-6 h-6 rounded-full bg-[#146B58] dark:bg-[#F5F2E9] text-white dark:text-[#0B1513] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            V
          </div>
          <div className="p-3 rounded-xl rounded-tl-none bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] text-xs text-[#0B1513] dark:text-[#F5F2E9]">
            &ldquo;Ideally within the next two months, and yes, we track stock in Google Sheets right now.&rdquo;
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{
            opacity: step >= 4 || prefersReducedMotion ? 1 : 0.55,
          }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="p-3.5 rounded-xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#146B58]/55 dark:border-[#B3F5DA]/60 space-y-2 shadow-subtle"
        >
          <div className="flex items-center justify-between text-xs pb-1.5 border-b border-[#D7DFD8] dark:border-[#2F4940]">
            <span className="font-bold text-[#0B1513] dark:text-[#F5F2E9] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#146B58] dark:text-[#B3F5DA]" />
              <span>Summary Ready for Team Handover</span>
            </span>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#146B58] text-white dark:bg-[#F5F2E9] dark:text-[#0B1513]">
              {step >= 4 || prefersReducedMotion ? "Handed over" : "Preparing"}
            </span>
          </div>
          <div className="text-[11px] text-[#52605B] dark:text-[#B1C7BE] space-y-1">
            <div>• Sample need: Customer ordering portal + inventory link</div>
            <div>• Context collected cleanly for team follow-up</div>
          </div>
        </motion.div>
      </div>

      <p className="text-xs text-[#52605B] dark:text-[#B1C7BE] text-center">
        Illustrative concept showing conversation gathering and team handover.
      </p>
    </div>
  );
};

export default SalesAgentProductAnimation;
