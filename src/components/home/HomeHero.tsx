import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import heroDesktopWebp from "@/assets/hero-studio.webp";
import heroDesktopJpg from "@/assets/hero-studio.jpg";
import heroMobileWebp from "@/assets/hero-studio-mobile.webp";
import heroMobileJpg from "@/assets/hero-studio-mobile.jpg";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

export const HomeHero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#FAF8F3] dark:bg-[#14182A] text-[#202640] dark:text-[#FAF8F3] pt-8 pb-12 md:pt-12 md:pb-16 lg:py-16 border-b border-[#D6DDEA] dark:border-[#313C59] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 5 Columns: Verbatim Copy & Immediate Actions */}
          <div className="lg:col-span-5 space-y-5 md:space-y-6 relative z-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: MOTION_EASE }}
              className="space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBEAFC] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] text-[#3D429D] dark:text-[#C8CBFF] text-xs font-semibold tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3D429D] dark:bg-[#C8CBFF]" aria-hidden="true" />
                <span>Software & AI Studio</span>
              </div>

              <h1 className="font-heading text-[38px] sm:text-[46px] lg:text-[58px] xl:text-[64px] leading-[1.04] tracking-tight text-[#202640] dark:text-[#FAF8F3] font-bold">
                Websites, apps and AI that{" "}
                <span className="font-serif italic font-normal text-[#3D429D] dark:text-[#C8CBFF]">
                  work together.
                </span>
              </h1>

              <p className="text-base sm:text-[17px] md:text-[18px] text-[#505B72] dark:text-[#B8C3DC] leading-[1.6] max-w-lg">
                DataBuks builds websites, custom software and AI workflows for businesses worldwide.
              </p>
            </motion.div>

            {/* Primary & Secondary Actions: Visible and interactive immediately */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                to="/contact"
                className="btn-primary px-6 py-3.5 text-sm sm:text-base whitespace-nowrap group"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 shrink-0 btn-arrow-shift" aria-hidden="true" />
              </Link>
              <Link
                to="/portfolio"
                className="btn-secondary px-6 py-3.5 text-sm sm:text-base whitespace-nowrap"
              >
                <Compass className="w-4 h-4 shrink-0 text-[#3D429D] dark:text-[#C8CBFF]" aria-hidden="true" />
                <span>Explore Our Work</span>
              </Link>
            </div>

            <p className="pt-1 text-xs sm:text-sm text-[#505B72] dark:text-[#B8C3DC]">
              Based in Nagpur, India. Working worldwide.
            </p>
          </div>

          {/* Right 7 Columns: Pale Sky-Blue Static Studio Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.42, ease: MOTION_EASE }}
            className="lg:col-span-7 w-full"
          >
            <div className="relative rounded-2xl overflow-hidden bg-[#E4EFFA] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] shadow-subtle">
              <picture>
                <source media="(max-width: 639px)" srcSet={heroMobileWebp} type="image/webp" />
                <source media="(max-width: 639px)" srcSet={heroMobileJpg} type="image/jpeg" />
                <source srcSet={heroDesktopWebp} type="image/webp" />
                <img
                  src={heroDesktopJpg}
                  alt="Slim silver desktop monitor and smartphone resting on a pale cool-blue studio surface showing coordinated minimal interface layouts"
                  width="1200"
                  height="960"
                  fetchPriority="high"
                  className="block w-full h-auto aspect-[5/4] object-cover"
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
