import React from "react";
import { motion } from "framer-motion";
import { Bot, CheckCircle2, RotateCcw } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

export const SalesAgentProductAnimation: React.FC = () => {
  const { containerRef, step, prefersReducedMotion, replay } = useArtworkPlayback(4, 900);

  return (
    <div
      ref={containerRef}
      className="rounded-3xl border border-[#D9E1F1] dark:border-[#2B3853] bg-[#FFFFFF] dark:bg-[#151E33] p-5 sm:p-6 shadow-card space-y-4 transition-colors duration-200"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#D9E1F1] dark:border-[#2B3853]">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-[#5146E5] dark:text-[#62DDEB]" />
          <span className="text-xs font-bold text-[#15203A] dark:text-[#F4F7FF]">
            Sales Agent Conversation & Handover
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
            title="Replay preview"
            aria-label="Replay Sales Agent preview"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Dimensional Artwork Stage */}
      <div className="relative bg-[#0B1124] rounded-2xl p-4 sm:p-5 border border-[#2B3853] space-y-3 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#635BFF]/20 blur-[60px] pointer-events-none"
        />

        {/* Step 1: Visitor Question */}
        <motion.div
          initial={false}
          animate={{ opacity: step >= 1 || step === 0 || prefersReducedMotion ? 1 : 0.4 }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="relative z-10 flex items-start gap-2.5 max-w-sm"
        >
          <div className="w-6 h-6 rounded-full bg-[#635BFF] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            V
          </div>
          <div className="p-3 rounded-xl rounded-tl-none bg-[#151E33] border border-[#2B3853] text-xs text-[#F4F7FF]">
            &ldquo;We're looking to set up an online ordering portal for our customers.&rdquo;
          </div>
        </motion.div>

        {/* Step 2: Agent Clarifies Details */}
        <motion.div
          initial={false}
          animate={{
            opacity: step >= 2 || prefersReducedMotion ? 1 : 0.4,
            y: step >= 2 || prefersReducedMotion ? 0 : 4,
          }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="relative z-10 flex items-start gap-2.5 max-w-sm ml-auto flex-row-reverse"
        >
          <div className="w-6 h-6 rounded-full bg-[#62DDEB]/15 border border-[#62DDEB]/45 flex items-center justify-center shrink-0 mt-0.5">
            <Bot className="w-3.5 h-3.5 text-[#62DDEB]" />
          </div>
          <div className="p-3 rounded-xl rounded-tr-none bg-[#1A2540] border border-[#3B4C70] text-xs text-[#F4F7FF]">
            &ldquo;Thanks for reaching out! Roughly when are you hoping to launch, and should ordering connect with an existing inventory list?&rdquo;
          </div>
        </motion.div>

        {/* Step 3: Visitor Shares Details */}
        <motion.div
          initial={false}
          animate={{
            opacity: step >= 3 || prefersReducedMotion ? 1 : 0.4,
            y: step >= 3 || prefersReducedMotion ? 0 : 4,
          }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="relative z-10 flex items-start gap-2.5 max-w-sm"
        >
          <div className="w-6 h-6 rounded-full bg-[#635BFF] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            V
          </div>
          <div className="p-3 rounded-xl rounded-tl-none bg-[#151E33] border border-[#2B3853] text-xs text-[#F4F7FF]">
            &ldquo;Ideally within the next two months, and yes, we track stock in Google Sheets right now.&rdquo;
          </div>
        </motion.div>

        {/* Step 4: Clean Team Handover */}
        <motion.div
          initial={false}
          animate={{
            opacity: step >= 4 || prefersReducedMotion ? 1 : 0.45,
            borderColor:
              step >= 4 || prefersReducedMotion ? "rgba(98, 221, 235, 0.7)" : "#2B3853",
          }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="relative z-10 p-3.5 rounded-xl bg-[#10172A] border border-[#2B3853] space-y-2"
        >
          <div className="flex items-center justify-between text-xs pb-1.5 border-b border-[#2B3853]">
            <span className="font-bold text-[#F4F7FF] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#62DDEB]" />
              <span>Summary Ready for Team Handover</span>
            </span>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#635BFF] text-white">
              {step >= 4 || prefersReducedMotion ? "Handed over" : "Preparing"}
            </span>
          </div>
          <div className="text-[11px] text-[#B6C2D9] space-y-1">
            <div>• Sample need: Customer ordering portal + inventory link</div>
            <div>• Context collected cleanly for team follow-up</div>
          </div>
        </motion.div>
      </div>

      <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] text-center">
        Illustrative concept showing conversation gathering and team handover.
      </p>
    </div>
  );
};

export default SalesAgentProductAnimation;
