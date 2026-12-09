import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

interface IllustrationProps {
  compact?: boolean;
}

/**
 * 1. Websites & E-commerce:
 * Layered browser & storefront frame with clean visual product focus and inquiry action.
 */
export const WebsiteServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`relative w-full rounded-2xl bg-[#0D1324] border border-[#2B3853]/90 overflow-hidden ${
        compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
      }`}
      aria-hidden="true"
    >
      {/* Ambient radial lighting */}
      <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#635BFF]/20 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 left-6 w-32 h-32 rounded-full bg-[#62DDEB]/15 blur-2xl pointer-events-none" />

      <div className="relative z-10 h-full flex items-center justify-center">
        {/* Desktop storefront plane */}
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
          transition={{ duration: 0.2, ease: MOTION_EASE }}
          className={`w-[86%] max-w-[340px] rounded-xl bg-gradient-to-b from-[#1A2540] to-[#121A30] border border-[#3B4C70] shadow-lg overflow-hidden ${
            compact ? "p-3" : "p-5"
          }`}
        >
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#2B3853]">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#2B3853]" />
              <span className="w-2 h-2 rounded-full bg-[#2B3853]" />
              <span className="w-2 h-2 rounded-full bg-[#62DDEB]/70" />
            </div>
            <div className="h-2 w-12 rounded-full bg-[#635BFF]/40" />
          </div>

          <div className="grid grid-cols-12 gap-3 items-center">
            <div className="col-span-7 space-y-2">
              <div className="h-2.5 w-full rounded-full bg-[#F4F7FF]/85" />
              <div className="h-2 w-4/5 rounded-full bg-[#B6C2D9]/35" />
              <div className="pt-1">
                <div className="inline-block h-5 w-16 rounded-md bg-[#635BFF]" />
              </div>
            </div>
            <div className="col-span-5 aspect-[4/3] rounded-lg bg-[#0B1124] border border-[#2B3853] flex items-center justify-center">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#635BFF]/60 to-[#62DDEB]/60 border border-white/20" />
            </div>
          </div>
        </motion.div>

        {/* Overlapping responsive mobile accent card */}
        <div
          className={`absolute right-3 sm:right-6 bottom-3 rounded-xl bg-[#151E33] border border-[#62DDEB]/45 shadow-xl ${
            compact ? "w-14 h-20 p-1.5" : "w-20 h-28 p-2.5"
          } flex flex-col justify-between`}
        >
          <div className="w-5 h-1 rounded-full bg-[#2B3853] mx-auto" />
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-[#62DDEB]/35" />
            <div className="h-1.5 w-3/4 rounded bg-[#2B3853]" />
          </div>
          <div className="h-3 w-full rounded bg-[#635BFF]/80" />
        </div>
      </div>
    </div>
  );
};

/**
 * 2. Apps & Custom Software:
 * Modular dimensional portal blocks + unified workflow modules.
 */
export const AppServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <div
      className={`relative w-full rounded-2xl bg-[#0D1324] border border-[#2B3853]/90 overflow-hidden ${
        compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
      }`}
      aria-hidden="true"
    >
      <div className="absolute -top-10 left-8 w-36 h-36 rounded-full bg-[#62DDEB]/15 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-8 w-44 h-44 rounded-full bg-[#635BFF]/20 blur-2xl pointer-events-none" />

      <div className="relative z-10 h-full flex items-center justify-center">
        <div className={`w-full max-w-[330px] grid grid-cols-12 gap-3 items-stretch ${compact ? "h-32" : "h-44"}`}>
          {/* Left Navigation Rail */}
          <div className="col-span-3 rounded-xl bg-[#10172A] border border-[#2B3853] p-2.5 flex flex-col justify-between">
            <div className="w-6 h-6 rounded-lg bg-[#635BFF]/30 border border-[#635BFF]/60" />
            <div className="space-y-2">
              <div className="h-2 w-full rounded-full bg-[#62DDEB]/60" />
              <div className="h-2 w-4/5 rounded-full bg-[#2B3853]" />
              <div className="h-2 w-full rounded-full bg-[#2B3853]" />
            </div>
          </div>

          {/* Right Task & Portal Modules */}
          <div className="col-span-9 flex flex-col gap-2.5">
            <div className="flex-1 rounded-xl bg-gradient-to-br from-[#1A2540] to-[#121A30] border border-[#3B4C70] p-3 flex items-center justify-between">
              <div className="space-y-1.5 flex-1">
                <div className="h-2.5 w-2/3 rounded-full bg-[#F4F7FF]/80" />
                <div className="h-2 w-1/2 rounded-full bg-[#B6C2D9]/35" />
              </div>
              <div className="w-7 h-7 rounded-full bg-[#62DDEB]/15 border border-[#62DDEB]/50 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#62DDEB]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 flex-1">
              <div className="rounded-xl bg-[#151E33] border border-[#2B3853] p-2.5 flex flex-col justify-end">
                <div className="h-2 w-3/4 rounded-full bg-[#635BFF]/65" />
              </div>
              <div className="rounded-xl bg-[#151E33] border border-[#2B3853] p-2.5 flex flex-col justify-end">
                <div className="h-2 w-2/3 rounded-full bg-[#2B3853]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 3. Automation & Integrations:
 * Connected geometric system nodes joined by illuminated pathways.
 */
export const AutomationServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <div
      className={`relative w-full rounded-2xl bg-[#0D1324] border border-[#2B3853]/90 overflow-hidden ${
        compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
      }`}
      aria-hidden="true"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-24 rounded-full bg-[#635BFF]/20 blur-2xl pointer-events-none" />

      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="relative w-full max-w-[330px] flex items-center justify-between gap-2">
          {/* Connecting SVG track behind nodes */}
          <svg
            className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-4 w-[calc(100%-4rem)] pointer-events-none"
            viewBox="0 0 200 10"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="0" y1="5" x2="200" y2="5" stroke="#2B3853" strokeWidth="2" />
            <line
              x1="0"
              y1="5"
              x2="200"
              y2="5"
              stroke="#62DDEB"
              strokeWidth="2"
              strokeDasharray="6 6"
              opacity="0.7"
            />
          </svg>

          {/* Left Trigger Node */}
          <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#151E33] border border-[#2B3853] shadow-md flex flex-col items-center justify-center gap-1.5">
            <div className="w-6 h-6 rounded-lg bg-[#635BFF]/25 border border-[#635BFF]/60" />
            <div className="h-1.5 w-8 rounded-full bg-[#B6C2D9]/50" />
          </div>

          {/* Center Core Routing Hub */}
          <div className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-b from-[#1F2C4C] to-[#131C33] border border-[#635BFF]/70 shadow-xl flex flex-col items-center justify-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#635BFF] flex items-center justify-center shadow-[0_0_20px_rgba(99,91,255,0.45)]">
              <div className="w-3 h-3 rounded-sm bg-white rotate-45" />
            </div>
            <div className="h-1.5 w-10 rounded-full bg-[#F4F7FF]/80" />
          </div>

          {/* Right Outcome Node */}
          <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#151E33] border border-[#62DDEB]/45 shadow-md flex flex-col items-center justify-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-[#62DDEB]/20 border border-[#62DDEB]/60 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#62DDEB]" />
            </div>
            <div className="h-1.5 w-8 rounded-full bg-[#B6C2D9]/50" />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 4. AI Agents & RAG Systems:
 * Document layers feeding into synthesis core with human review boundary.
 */
export const AiServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <div
      className={`relative w-full rounded-2xl bg-[#0D1324] border border-[#2B3853]/90 overflow-hidden ${
        compact ? "h-44 p-4" : "h-64 sm:h-72 p-6 sm:p-8"
      }`}
      aria-hidden="true"
    >
      <div className="absolute -bottom-10 right-8 w-44 h-44 rounded-full bg-[#62DDEB]/18 blur-2xl pointer-events-none" />
      <div className="absolute -top-10 left-8 w-36 h-36 rounded-full bg-[#635BFF]/20 blur-2xl pointer-events-none" />

      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="w-full max-w-[330px] flex items-center justify-between gap-3">
          {/* Layered Knowledge Stack */}
          <div className="relative w-20 h-24 sm:w-24 sm:h-28 flex items-center justify-center">
            <div className="absolute w-16 h-20 rounded-xl bg-[#10172A] border border-[#2B3853] -translate-x-2 -translate-y-2" />
            <div className="absolute w-16 h-20 rounded-xl bg-[#151E33] border border-[#3B4C70] translate-x-0 translate-y-0" />
            <div className="relative w-16 h-20 rounded-xl bg-[#1A2540] border border-[#62DDEB]/50 translate-x-2 translate-y-2 p-2.5 flex flex-col justify-center gap-1.5 shadow-lg">
              <div className="h-1.5 w-full rounded-full bg-[#62DDEB]/80" />
              <div className="h-1.5 w-3/4 rounded-full bg-[#B6C2D9]/40" />
              <div className="h-1.5 w-5/6 rounded-full bg-[#B6C2D9]/30" />
            </div>
          </div>

          {/* Connection */}
          <div className="h-0.5 flex-1 bg-gradient-to-r from-[#62DDEB] to-[#635BFF] rounded-full opacity-80" />

          {/* Assistant & Human Review Ring */}
          <div className="w-28 sm:w-32 rounded-2xl bg-gradient-to-b from-[#1A2540] to-[#121A30] border border-[#635BFF]/55 p-3 sm:p-3.5 shadow-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="w-2.5 h-2.5 rounded-full bg-[#62DDEB]" />
              <span className="h-1.5 w-10 rounded-full bg-[#635BFF]/60" />
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-2 w-full rounded-full bg-[#F4F7FF]/85" />
              <div className="h-2 w-4/5 rounded-full bg-[#B6C2D9]/45" />
            </div>
            <div className="pt-1 flex justify-end">
              <span className="h-2 w-8 rounded-full bg-[#62DDEB]/40" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

