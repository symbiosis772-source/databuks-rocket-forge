import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import heroDesktopWebp from "@/assets/hero-editorial-workspace.webp";
import heroDesktopJpg from "@/assets/hero-editorial-workspace.jpg";
import heroMobileWebp from "@/assets/hero-editorial-workspace-mobile.webp";
import heroMobileJpg from "@/assets/hero-editorial-workspace-mobile.jpg";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

export const HomeHero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#FBF3EB] dark:bg-[#191214] pt-12 pb-16 md:pt-16 md:pb-24 border-b border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Group 1 (Left): Clear Headline, Supporting Copy, and Two Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="lg:col-span-6 space-y-6 md:space-y-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F1E2D6] dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] text-[#70283D] dark:text-[#F0D5C4] text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-[#70283D] dark:bg-[#D6A0AB] shrink-0" />
              <span>Software & AI Agency</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] lg:leading-[1.1] tracking-tight text-[#302125] dark:text-[#FFF5EE] font-bold">
              Thoughtful websites, apps and AI{" "}
              <span className="font-serif italic font-normal text-[#70283D] dark:text-[#D6A0AB]">
                for your business.
              </span>
            </h1>

            <p className="text-base sm:text-[17px] md:text-[18px] text-[#705D60] dark:text-[#D1BDBF] leading-[1.65] max-w-xl">
              We build websites, custom software and AI-powered workflows for businesses and founders worldwide.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                to="/contact"
                className="btn-primary px-6 py-3.5 text-sm sm:text-base whitespace-nowrap group"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
              <Link
                to="/portfolio"
                className="btn-secondary px-6 py-3.5 text-sm sm:text-base whitespace-nowrap"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Explore Our Work</span>
              </Link>
            </div>

            {/* Concise Studio Facts */}
            <div className="pt-2 text-xs md:text-sm text-[#705D60] dark:text-[#D1BDBF] flex flex-wrap items-center gap-y-1.5 gap-x-3">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0" />
                <span>Clear written scope</span>
              </div>
              <span className="text-[#DDC7C1] dark:text-[#50363F] hidden sm:inline">•</span>
              <span>Direct engineering team</span>
              <span className="text-[#DDC7C1] dark:text-[#50363F] hidden sm:inline">•</span>
              <span>Based in Nagpur, India. Working worldwide.</span>
            </div>
          </motion.div>

          {/* Group 2 (Right): Substantial Editorial Workspace Photograph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE }}
            className="lg:col-span-6 w-full"
          >
            <div className="rounded-2xl overflow-hidden border border-[#DDC7C1] dark:border-[#50363F] bg-[#F1E2D6] dark:bg-[#24191D] shadow-card group">
              <picture>
                <source media="(max-width: 639px)" srcSet={heroMobileWebp} type="image/webp" />
                <source media="(max-width: 639px)" srcSet={heroMobileJpg} type="image/jpeg" />
                <source srcSet={heroDesktopWebp} type="image/webp" />
                <img
                  src={heroDesktopJpg}
                  alt="Modern software workspace with a clean monitor, dark laptop, and burgundy desk accents in warm natural lighting"
                  width="1152"
                  height="864"
                  fetchPriority="high"
                  className="w-full h-auto aspect-[16/10] sm:aspect-[4/3] object-cover transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
                />
              </picture>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
