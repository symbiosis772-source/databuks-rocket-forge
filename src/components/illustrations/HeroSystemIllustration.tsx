import React from "react";
import { motion } from "framer-motion";
import { RotateCcw, Pause, Play, Layers, BookOpen, Workflow } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

/**
 * Dimensional connected-software composition:
 * - Substantial central application panel ("Build")
 * - Supporting Knowledge element ("Connect")
 * - Supporting Automation element ("Automate")
 * - Clean routed connecting paths with animated light travel (~4s one-shot sequence)
 * - Simplified on mobile to Main Panel + 1 connection + 1 supporting node ("Automate")
 */
export const HeroSystemIllustration: React.FC = () => {
  // 4 stages at 950ms = ~3.8s total, then settles cleanly
  const { containerRef, step, isSettled, isPaused, prefersReducedMotion, replay, togglePause } =
    useArtworkPlayback(4, 950);

  const pulseActive = !prefersReducedMotion && !isPaused && step >= 3 && step < 4;

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-3xl bg-[#0B1124] border border-[#D9E1F1] dark:border-[#2B3853] shadow-artwork overflow-hidden select-none"
      role="img"
      aria-label="Illustrative system showing how DataBuks helps businesses Build software, Connect knowledge, and Automate workflows."
    >
      {/* Atmospheric Midnight Radial Illumination (Violet & Cyan accents) */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-16 w-72 h-72 rounded-full bg-[#635BFF]/20 blur-[70px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-12 w-72 h-72 rounded-full bg-[#62DDEB]/15 blur-[70px] pointer-events-none"
      />

      {/* Fine Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.18] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #2B3853 1px, transparent 1px), linear-gradient(to bottom, #2B3853 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 85% 80% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 80% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      {/* Main Composition Stage */}
      <div className="relative z-10 p-6 sm:p-8 lg:p-10 min-h-[340px] sm:min-h-[430px] lg:min-h-[470px] flex flex-col justify-between">
        {/* Desktop SVG Routed Connections Layer (behind panels) */}
        <svg
          className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 600 460"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroPathLeft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#62DDEB" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#62DDEB" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#635BFF" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="heroPathRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#635BFF" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#635BFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#62DDEB" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Base structural connecting paths (always crisp and visible as still image) */}
          <path
            d="M 135 128 C 135 205, 195 225, 250 225"
            stroke="#2B3853"
            strokeWidth="1.5"
          />
          <path
            d="M 355 240 C 425 240, 465 265, 465 335"
            stroke="#2B3853"
            strokeWidth="1.5"
          />

          {/* Illuminated route overlays */}
          <motion.path
            d="M 135 128 C 135 205, 195 225, 250 225"
            stroke="url(#heroPathLeft)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={false}
            animate={{
              pathLength: step >= 3 || prefersReducedMotion ? 1 : 0.35,
              opacity: step >= 3 || prefersReducedMotion ? 0.95 : 0.35,
            }}
            transition={{ duration: 0.9, ease: MOTION_EASE }}
          />
          <motion.path
            d="M 355 240 C 425 240, 465 265, 465 335"
            stroke="url(#heroPathRight)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={false}
            animate={{
              pathLength: step >= 3 || prefersReducedMotion ? 1 : 0.35,
              opacity: step >= 3 || prefersReducedMotion ? 0.95 : 0.35,
            }}
            transition={{ duration: 0.9, delay: 0.15, ease: MOTION_EASE }}
          />

          {/* Traveling light pulses along paths during Step 3 */}
          {pulseActive && (
            <>
              <motion.circle
                r="4"
                fill="#62DDEB"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  cx: [135, 145, 195, 250],
                  cy: [128, 185, 222, 225],
                }}
                transition={{ duration: 1.0, ease: "easeInOut" }}
              />
              <motion.circle
                r="4"
                fill="#635BFF"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  cx: [355, 415, 458, 465],
                  cy: [240, 244, 285, 335],
                }}
                transition={{ duration: 1.0, delay: 0.25, ease: "easeInOut" }}
              />
            </>
          )}

          {/* Subtle anchor dots */}
          <circle cx="135" cy="128" r="3.5" fill="#62DDEB" opacity="0.85" />
          <circle cx="250" cy="225" r="3.5" fill="#635BFF" opacity="0.9" />
          <circle cx="355" cy="240" r="3.5" fill="#635BFF" opacity="0.9" />
          <circle cx="465" cy="335" r="3.5" fill="#62DDEB" opacity="0.85" />
        </svg>

        {/* TOP-LEFT SUPPORTING ELEMENT: CONNECT (Knowledge) - Hidden on narrow mobile for clean simplification */}
        <motion.div
          initial={false}
          animate={{
            opacity: step >= 2 || step === 0 || prefersReducedMotion ? 1 : 0.72,
            y: step >= 2 || prefersReducedMotion ? 0 : 8,
          }}
          transition={{ duration: 0.55, ease: MOTION_EASE }}
          className="hidden sm:flex relative z-20 self-start w-[210px] rounded-2xl bg-[#10172A]/95 border border-[#2B3853] shadow-lg p-3.5 backdrop-blur-sm items-center gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-[#62DDEB]/12 border border-[#62DDEB]/35 flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4 text-[#62DDEB]" />
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="text-[13px] font-semibold text-[#F4F7FF] tracking-tight">Connect</div>
            {/* Layered dimensional geometric planes */}
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded-full bg-[#2B3853] overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-[#62DDEB]/70" />
              </div>
              <div className="h-1.5 w-4/5 rounded-full bg-[#2B3853]/70" />
            </div>
          </div>
        </motion.div>

        {/* CENTRAL SUBSTANTIAL APPLICATION PANEL: BUILD */}
        <motion.div
          initial={false}
          animate={{
            opacity: step >= 1 || step === 0 || prefersReducedMotion ? 1 : 0.85,
            y: step >= 1 || prefersReducedMotion ? 0 : 12,
          }}
          transition={{ duration: 0.6, ease: MOTION_EASE }}
          className="relative z-20 mx-auto w-full max-w-[340px] sm:max-w-[370px] my-3 sm:my-4 rounded-2xl bg-gradient-to-b from-[#1A2540] to-[#121A30] border border-[#3B4C70] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.65)] overflow-hidden"
        >
          {/* Top specular rim highlight */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#635BFF]/70 to-transparent" />

          {/* Clean window bar */}
          <div className="px-4 py-3 border-b border-[#2B3853]/80 flex items-center justify-between bg-[#0E1528]/70">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#2B3853]" />
              <span className="w-2 h-2 rounded-full bg-[#2B3853]" />
              <span className="w-2 h-2 rounded-full bg-[#62DDEB]/60" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#635BFF]/15 border border-[#635BFF]/35">
              <Layers className="w-3 h-3 text-[#62DDEB]" />
              <span className="text-xs font-semibold text-[#F4F7FF] tracking-tight">Build</span>
            </div>
          </div>

          {/* Dimensional Layered Interface Geometry (No tiny tables, no metrics) */}
          <div className="p-5 sm:p-6 space-y-4">
            {/* Layered primary focus block */}
            <div className="p-4 rounded-xl bg-[#0D1324]/90 border border-[#2B3853] space-y-2.5">
              <div className="h-2.5 w-2/3 rounded-full bg-gradient-to-r from-[#F4F7FF]/90 to-[#B6C2D9]/40" />
              <div className="h-2 w-1/2 rounded-full bg-[#2B3853]" />
            </div>

            {/* Dual balanced architectural blocks */}
            <div className="grid grid-cols-2 gap-3">
              <div className="h-16 rounded-xl bg-[#151E33] border border-[#2B3853]/90 p-3 flex flex-col justify-between">
                <div className="w-5 h-5 rounded-md bg-[#635BFF]/25 border border-[#635BFF]/50" />
                <div className="h-1.5 w-3/4 rounded-full bg-[#B6C2D9]/40" />
              </div>
              <div className="h-16 rounded-xl bg-[#151E33] border border-[#2B3853]/90 p-3 flex flex-col justify-between">
                <div className="w-5 h-5 rounded-md bg-[#62DDEB]/20 border border-[#62DDEB]/45" />
                <div className="h-1.5 w-2/3 rounded-full bg-[#B6C2D9]/40" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Simplified Mobile Single Connection Line */}
        <div className="flex sm:hidden justify-center my-1" aria-hidden="true">
          <div className="w-0.5 h-6 bg-gradient-to-b from-[#635BFF] to-[#62DDEB] rounded-full opacity-80" />
        </div>

        {/* BOTTOM-RIGHT SUPPORTING ELEMENT: AUTOMATE */}
        <motion.div
          initial={false}
          animate={{
            opacity: step >= 2 || step === 0 || prefersReducedMotion ? 1 : 0.72,
            y: step >= 2 || prefersReducedMotion ? 0 : 8,
          }}
          transition={{ duration: 0.55, delay: 0.1, ease: MOTION_EASE }}
          className="relative z-20 mx-auto sm:mx-0 sm:self-end w-full max-w-[230px] sm:w-[220px] rounded-2xl bg-[#10172A]/95 border border-[#2B3853] shadow-lg p-3.5 backdrop-blur-sm flex items-center gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-[#635BFF]/20 border border-[#635BFF]/45 flex items-center justify-center shrink-0">
            <Workflow className="w-4 h-4 text-[#A5B4FC]" />
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="text-[13px] font-semibold text-[#F4F7FF] tracking-tight">Automate</div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 flex-1 rounded-full bg-[#635BFF]/65" />
              <span className="w-2 h-2 rounded-full bg-[#62DDEB]" />
              <span className="h-1.5 w-6 rounded-full bg-[#2B3853]" />
            </div>
          </div>
        </motion.div>

        {/* Discreet Caption & Unobtrusive Corner Playback Controls */}
        <div className="relative z-20 flex items-center justify-between pt-4 mt-2 border-t border-[#2B3853]/50">
          <span className="text-[11px] font-medium text-[#B6C2D9]/80 tracking-wide">
            Illustrative system
          </span>

          <div className="flex items-center gap-1.5">
            {!isSettled && !prefersReducedMotion && (
              <button
                type="button"
                onClick={togglePause}
                className="p-1.5 rounded-lg text-[#B6C2D9]/80 hover:text-[#F4F7FF] hover:bg-[#151E33] border border-transparent hover:border-[#2B3853] transition-colors focus-ring"
                aria-label={isPaused ? "Resume animation" : "Pause animation"}
                title={isPaused ? "Resume" : "Pause"}
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            )}
            <button
              type="button"
              onClick={replay}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] text-[#B6C2D9]/80 hover:text-[#F4F7FF] hover:bg-[#151E33] border border-transparent hover:border-[#2B3853] transition-colors focus-ring"
              aria-label="Replay animation"
              title="Replay animation"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSystemIllustration;

