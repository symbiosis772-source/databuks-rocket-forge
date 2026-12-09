import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import AiCapabilitiesDiagram from "@/components/illustrations/AiCapabilitiesDiagram";

export const HomeAiSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#F1E2D6] dark:bg-[#24191D] border-b border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] text-[#70283D] dark:text-[#F0D5C4] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
                <span>AI Capabilities</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE]">
                Useful AI built around your own information.
              </h2>

              <p className="text-base sm:text-[17px] text-[#302125] dark:text-[#D1BDBF] leading-relaxed">
                We build retrieval-augmented generation (RAG) assistants that answer from your approved files, AI agents that handle defined tasks with human review, and connected workflows that keep systems in sync.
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

          <AiCapabilitiesDiagram />
        </RevealGroup>
      </div>
    </section>
  );
};

export default HomeAiSection;
