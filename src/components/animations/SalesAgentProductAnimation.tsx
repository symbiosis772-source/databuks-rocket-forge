import React from "react";
import { motion } from "framer-motion";
import { Bot, CheckCircle2, RotateCcw } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

export const SalesAgentProductAnimation: React.FC = () => {
  const { containerRef, step, prefersReducedMotion, replay } = useArtworkPlayback(4, 900);

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-[#D6DDEA] dark:border-[#313C59] bg-[#FFFFFF] dark:bg-[#1E253C] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#D6DDEA] dark:border-[#313C59]">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-[#3D429D] dark:text-[#C8CBFF]" />
          <span className="text-xs font-bold text-[#202640] dark:text-[#FAF8F3]">
            Sales Agent Conversation & Handover
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#E4EFFA] dark:bg-[#1A2036] text-[#3D429D] dark:text-[#FAF8F3] border border-[#D6DDEA] dark:border-[#313C59]">
            Concept preview
          </span>
          <button
            type="button"
            onClick={replay}
            className="p-1.5 rounded-lg text-[#505B72] dark:text-[#B8C3DC] hover:text-[#3D429D] dark:hover:text-[#FAF8F3] hover:bg-[#E4EFFA] dark:hover:bg-[#1A2036] transition-colors focus-ring"
            title="Replay preview"
            aria-label="Replay Sales Agent preview"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Warm Beige & Maroon Preview Stage */}
      <div className="relative bg-[#E4EFFA]/70 dark:bg-[#1A2036] rounded-xl p-4 sm:p-5 border border-[#D6DDEA] dark:border-[#313C59] space-y-3 overflow-hidden">
        <motion.div
          initial={false}
          animate={{ opacity: step >= 1 || step === 0 || prefersReducedMotion ? 1 : 0.5 }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="flex items-start gap-2.5 max-w-sm"
        >
          <div className="w-6 h-6 rounded-full bg-[#3D429D] dark:bg-[#FAF8F3] text-white dark:text-[#14182A] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            V
          </div>
          <div className="p-3 rounded-xl rounded-tl-none bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] text-xs text-[#202640] dark:text-[#FAF8F3]">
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
          <div className="w-6 h-6 rounded-full bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#3D429D] dark:border-[#C8CBFF] flex items-center justify-center shrink-0 mt-0.5">
            <Bot className="w-3.5 h-3.5 text-[#3D429D] dark:text-[#C8CBFF]" />
          </div>
          <div className="p-3 rounded-xl rounded-tr-none bg-[#FAF8F3] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59] text-xs text-[#202640] dark:text-[#FAF8F3]">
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
          <div className="w-6 h-6 rounded-full bg-[#3D429D] dark:bg-[#FAF8F3] text-white dark:text-[#14182A] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            V
          </div>
          <div className="p-3 rounded-xl rounded-tl-none bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] text-xs text-[#202640] dark:text-[#FAF8F3]">
            &ldquo;Ideally within the next two months, and yes, we track stock in Google Sheets right now.&rdquo;
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{
            opacity: step >= 4 || prefersReducedMotion ? 1 : 0.55,
          }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="p-3.5 rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#3D429D]/55 dark:border-[#C8CBFF]/60 space-y-2 shadow-subtle"
        >
          <div className="flex items-center justify-between text-xs pb-1.5 border-b border-[#D6DDEA] dark:border-[#313C59]">
            <span className="font-bold text-[#202640] dark:text-[#FAF8F3] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#3D429D] dark:text-[#C8CBFF]" />
              <span>Summary Ready for Team Handover</span>
            </span>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#3D429D] text-white dark:bg-[#FAF8F3] dark:text-[#14182A]">
              {step >= 4 || prefersReducedMotion ? "Handed over" : "Preparing"}
            </span>
          </div>
          <div className="text-[11px] text-[#505B72] dark:text-[#B8C3DC] space-y-1">
            <div>• Sample need: Customer ordering portal + inventory link</div>
            <div>• Context collected cleanly for team follow-up</div>
          </div>
        </motion.div>
      </div>

      <p className="text-xs text-[#505B72] dark:text-[#B8C3DC] text-center">
        Illustrative concept showing conversation gathering and team handover.
      </p>
    </div>
  );
};

export default SalesAgentProductAnimation;
