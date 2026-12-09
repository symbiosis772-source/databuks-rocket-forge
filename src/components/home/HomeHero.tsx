import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import heroDesktopWebp from "@/assets/hero-gateway.webp";
import heroDesktopJpg from "@/assets/hero-gateway.jpg";
import heroMobileWebp from "@/assets/hero-gateway-mobile.webp";
import heroMobileJpg from "@/assets/hero-gateway-mobile.jpg";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

const TRACE_PATHS = [
  // Left trace: browser frame inlay -> gateway opening
  "M 16.7 75.8 C 23 69.5, 29 70.5, 36.5 70.4 C 42.5 70.3, 45.5 67.2, 56.6 55.3",
  // Center trace: document inlay -> gateway opening
  "M 35.2 79.3 L 56.8 59.1",
  // Right trace: workflow node inlay -> gateway opening
  "M 54.2 85.2 C 57.6 81.6, 56.8 78.2, 52.0 74.5 C 48.2 71.2, 49.0 69.2, 56.9 64.4",
];

export const HomeHero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const renderCopperSweepSvg = (viewBox: string, className: string) => (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    >
      <defs>
        <linearGradient id="copperGleamGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D48C66" stopOpacity="0" />
          <stop offset="50%" stopColor="#F4BE9D" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFF1E8" stopOpacity="0" />
        </linearGradient>
      </defs>
      {TRACE_PATHS.map((d, index) => (
        <motion.path
          key={index}
          d={d}
          fill="none"
          stroke="url(#copperGleamGrad)"
          strokeWidth="0.55"
          strokeLinecap="round"
          strokeDasharray="16 84"
          initial={{ strokeDashoffset: 16, opacity: 0 }}
          animate={{
            strokeDashoffset: [16, -84],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: 2.3,
            delay: 0.35 + index * 0.14,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}
    </svg>
  );

  return (
    <section className="bg-[#F8EDE4] dark:bg-[#1C1117] pt-8 pb-14 md:pt-12 md:pb-20 border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[44fr_56fr] gap-8 lg:gap-12 items-center">
          {/* Group 1 (Left, ~44%): Headline, Copy & Immediately Interactive Actions */}
          <div className="space-y-5 md:space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: MOTION_EASE }}
              className="space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] text-[#74243D] dark:text-[#EFBAC6] text-xs font-semibold tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C87D55]" />
                <span>Software & AI Studio</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] lg:leading-[1.08] tracking-tight text-[#2B191F] dark:text-[#FFF1E8] font-bold">
                Websites, apps and AI that{" "}
                <span className="font-serif italic font-normal text-[#74243D] dark:text-[#EFBAC6]">
                  work together.
                </span>
              </h1>

              <p className="text-base sm:text-[17px] md:text-[18px] text-[#665057] dark:text-[#D3B9BF] leading-[1.6] max-w-lg">
                DataBuks builds websites, custom software and AI workflows for businesses worldwide.
              </p>
            </motion.div>

            {/* Primary & Secondary Actions (Available Immediately) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                to="/contact"
                className="btn-primary px-6 py-3.5 text-sm sm:text-base whitespace-nowrap group"
              >
                <span>Discuss Your Project</span>
                <span className="btn-arrow-slot" aria-hidden="true">
                  <ArrowRight className="w-4 h-4 btn-arrow-primary" />
                  <ArrowRight className="w-4 h-4 btn-arrow-incoming" />
                </span>
              </Link>
              <Link
                to="/portfolio"
                className="btn-secondary px-6 py-3.5 text-sm sm:text-base whitespace-nowrap"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Explore Our Work</span>
              </Link>
            </div>

            <p className="pt-1 text-xs sm:text-sm text-[#665057] dark:text-[#D3B9BF]">
              Based in Nagpur, India. Working worldwide.
            </p>
          </div>

          {/* Group 2 (Right, ~56%): Smoked Burgundy Glass Gateway & Copper Traces */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: MOTION_EASE }}
            className="w-full"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#DFCBC5] dark:border-[#65404D] bg-[#F2E2D6] dark:bg-[#2C1721] shadow-card">
              <picture>
                <source media="(max-width: 639px)" srcSet={heroMobileWebp} type="image/webp" />
                <source media="(max-width: 639px)" srcSet={heroMobileJpg} type="image/jpeg" />
                <source srcSet={heroDesktopWebp} type="image/webp" />
                <img
                  src={heroDesktopJpg}
                  alt="Smoked burgundy glass gateway on warm peach stone with three converging copper paths from etched browser, document, and workflow icons"
                  width="1080"
                  height="864"
                  fetchPriority="high"
                  className="block w-full h-auto aspect-[5/4] object-cover"
                />
              </picture>

              {/* Restrained one-time 2.5s copper path highlight aligned to the artwork */}
              {!prefersReducedMotion && (
                <>
                  {renderCopperSweepSvg("0 0 100 100", "hidden sm:block")}
                  {renderCopperSweepSvg("1.85 5.55 91.85 91.90", "sm:hidden")}
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
