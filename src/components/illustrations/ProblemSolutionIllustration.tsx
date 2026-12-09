import React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Globe, Workflow, Search, CheckCircle2 } from "lucide-react";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

interface ProblemSolutionIllustrationProps {
  selectedIndex: number;
}

export const ProblemSolutionIllustration: React.FC<ProblemSolutionIllustrationProps> = ({
  selectedIndex,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const scenes = [
    {
      badge: "Online Presence",
      title: "Clear service website & direct enquiry path",
      icon: Globe,
      highlightColor: "#635BFF",
      visual: (
        <div className="w-full max-w-[340px] mx-auto space-y-3">
          {/* Clean Browser Composition */}
          <div className="rounded-xl bg-gradient-to-b from-[#1A2540] to-[#121A30] border border-[#3B4C70] p-4 shadow-lg space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#2B3853]">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#2B3853]" />
                <span className="w-2 h-2 rounded-full bg-[#62DDEB]/70" />
              </div>
              <span className="text-[11px] font-medium text-[#B6C2D9]">Your Website</span>
            </div>
            <div className="space-y-2">
              <div className="h-3 w-4/5 rounded-full bg-[#F4F7FF]/90" />
              <div className="h-2 w-3/5 rounded-full bg-[#B6C2D9]/40" />
            </div>
            <div className="pt-1 flex items-center gap-2">
              <div className="px-3 py-1.5 rounded-lg bg-[#635BFF] text-white text-[11px] font-semibold">
                Enquire Now
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-[#151E33] border border-[#2B3853] text-[#B6C2D9] text-[11px]">
                Services
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-[#62DDEB]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Visitors immediately understand what you offer</span>
          </div>
        </div>
      ),
    },
    {
      badge: "Workflow Automation",
      title: "Connected forms, updates & team notifications",
      icon: Workflow,
      highlightColor: "#62DDEB",
      visual: (
        <div className="w-full max-w-[340px] mx-auto space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 rounded-xl bg-[#151E33] border border-[#2B3853] p-3 text-center space-y-1">
              <div className="text-xs font-semibold text-[#F4F7FF]">Customer Form</div>
              <div className="h-1.5 w-10 mx-auto rounded-full bg-[#635BFF]/70" />
            </div>
            <div className="w-6 h-0.5 bg-gradient-to-r from-[#635BFF] to-[#62DDEB]" />
            <div className="flex-1 rounded-xl bg-[#1A2540] border border-[#62DDEB]/50 p-3 text-center space-y-1 shadow-md">
              <div className="text-xs font-semibold text-[#F4F7FF]">CRM Synced</div>
              <div className="h-1.5 w-10 mx-auto rounded-full bg-[#62DDEB]" />
            </div>
            <div className="w-6 h-0.5 bg-gradient-to-r from-[#62DDEB] to-[#635BFF]" />
            <div className="flex-1 rounded-xl bg-[#151E33] border border-[#2B3853] p-3 text-center space-y-1">
              <div className="text-xs font-semibold text-[#F4F7FF]">Team Alert</div>
              <div className="h-1.5 w-10 mx-auto rounded-full bg-[#635BFF]/70" />
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-[#62DDEB]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Eliminates manual copy-pasting across everyday tools</span>
          </div>
        </div>
      ),
    },
    {
      badge: "Knowledge Search",
      title: "Searchable answers grounded in your documents",
      icon: Search,
      highlightColor: "#635BFF",
      visual: (
        <div className="w-full max-w-[340px] mx-auto space-y-3">
          <div className="rounded-xl bg-[#151E33] border border-[#2B3853] p-3.5 space-y-2.5">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0B1124] border border-[#2B3853] text-xs text-[#F4F7FF]">
              <Search className="w-3.5 h-3.5 text-[#62DDEB] shrink-0" />
              <span>Team asks a question...</span>
            </div>
            <div className="p-3 rounded-lg bg-[#1A2540] border border-[#635BFF]/50 space-y-1.5">
              <div className="text-xs font-semibold text-[#F4F7FF]">Answer from approved guide</div>
              <div className="h-1.5 w-full rounded-full bg-[#B6C2D9]/45" />
              <div className="text-[11px] text-[#62DDEB] font-medium pt-0.5">
                With direct link to the source document
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-[#62DDEB]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Answers stay inside your approved files and policies</span>
          </div>
        </div>
      ),
    },
  ];

  const activeScene = scenes[selectedIndex] || scenes[0];

  return (
    <div className="relative rounded-3xl bg-[#0B1124] border border-[#D9E1F1] dark:border-[#2B3853] shadow-artwork p-6 sm:p-8 min-h-[280px] sm:min-h-[320px] flex flex-col justify-between overflow-hidden">
      {/* Subtle violet & cyan corner glow */}
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#635BFF]/20 blur-[60px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#62DDEB]/15 blur-[60px] pointer-events-none"
      />

      <div className="relative z-10 flex items-center justify-between pb-4 border-b border-[#2B3853]/70">
        <span className="text-xs font-semibold text-[#62DDEB] uppercase tracking-wider">
          {activeScene.badge}
        </span>
        <span className="text-[11px] text-[#B6C2D9]/80">Sample solution</span>
      </div>

      <div className="relative z-10 my-auto py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndex}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
          >
            {activeScene.visual}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 text-center text-xs text-[#B6C2D9]">
        {activeScene.title}
      </div>
    </div>
  );
};

export default ProblemSolutionIllustration;

