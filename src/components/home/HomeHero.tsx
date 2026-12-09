import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import HeroSystemIllustration from "@/components/illustrations/HeroSystemIllustration";

export const HomeHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F9FF] dark:bg-[#080C18] pt-12 pb-16 md:pt-16 md:pb-24 border-b border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
      {/* Subtle radial background illumination */}
      <div
        className="absolute -top-32 right-0 w-[640px] h-[520px] rounded-full bg-[#5146E5]/[0.06] dark:bg-[#635BFF]/[0.12] blur-[110px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/4 w-[420px] h-[360px] rounded-full bg-[#087C8B]/[0.05] dark:bg-[#62DDEB]/[0.07] blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Confident Split Layout: ~45% copy / ~55% visual on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-[45fr_55fr] gap-10 lg:gap-12 items-center">
          {/* Left Column (~45%): Headline, Value Proposition, and CTAs */}
          <div className="space-y-6 md:space-y-7 animate-in fade-in slide-in-from-bottom-3 duration-500">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EDF1FC] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] text-[#15203A] dark:text-[#F4F7FF] text-[11px] sm:text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-[#5146E5] dark:bg-[#62DDEB] shrink-0" />
              <span>Software & AI Engineering Studio</span>
            </div>

            {/* Hero Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] lg:leading-[1.1] tracking-tight text-[#15203A] dark:text-[#F4F7FF] font-bold">
              Websites, apps and AI{" "}
              <span className="font-serif italic font-normal text-[#5146E5] dark:text-[#62DDEB]">
                that move your business forward.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] leading-[1.65] max-w-xl">
              We build websites, custom software, RAG systems and automated workflows for businesses and founders worldwide.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="btn-primary px-5 xl:px-6 py-3.5 text-sm xl:text-base whitespace-nowrap group"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
              <Link
                to="/portfolio"
                className="btn-secondary px-5 xl:px-6 py-3.5 text-sm xl:text-base whitespace-nowrap"
              >
                <Compass className="w-4 h-4 text-[#5146E5] dark:text-[#62DDEB] shrink-0" />
                <span>Explore Our Work</span>
              </Link>
            </div>

            {/* Direct Business Context */}
            <div className="pt-2 text-xs md:text-sm text-[#52617B] dark:text-[#B6C2D9] flex flex-wrap items-center gap-y-1.5 gap-x-3">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB] shrink-0" />
                <span>Clear written scope</span>
              </div>
              <span className="text-[#D9E1F1] dark:text-[#2B3853] hidden sm:inline">•</span>
              <span>Direct engineering team</span>
              <span className="text-[#D9E1F1] dark:text-[#2B3853] hidden sm:inline">•</span>
              <span>Based in Nagpur, India. Working worldwide.</span>
            </div>
          </div>

          {/* Right Column (~55%): Dimensional Animated Software System */}
          <div className="w-full">
            <HeroSystemIllustration />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
