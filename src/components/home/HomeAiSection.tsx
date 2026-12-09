import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import AiCapabilitiesDiagram from "@/components/illustrations/AiCapabilitiesDiagram";

export const HomeAiSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#EDF1FC] dark:bg-[#10172A] border-b border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] text-[#15203A] dark:text-[#F4F7FF] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" />
                <span>AI Capabilities</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
                Your business knowledge, connected to useful AI.
              </h2>

              <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                Custom knowledge assistants, AI agents and workflows built around your data and processes.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/ai-solutions"
                className="btn-primary px-6 py-3.5 text-sm group"
              >
                <span>Explore AI Solutions</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
            </div>
          </div>

          {/* Prominent Two-Path Animated Diagram */}
          <AiCapabilitiesDiagram />
        </RevealGroup>
      </div>
    </section>
  );
};

export default HomeAiSection;
