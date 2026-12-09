import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import AiCapabilitiesDiagram from "@/components/illustrations/AiCapabilitiesDiagram";

export const HomeAiSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#37101E] text-[#FFF1E8] border-b border-[#65404D] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2C101A] border border-[#65404D] text-[#EFBAC6] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#C87D55]" />
                <span>AI Feature</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[40px] lg:leading-[1.15] font-bold tracking-tight text-[#FFF1E8]">
                Company knowledge connected to practical AI workflows.
              </h2>

              <p className="text-base sm:text-[17px] text-[#D3B9BF] leading-relaxed">
                We build retrieval-augmented generation (RAG) systems, custom AI agents and connected automations shaped around your approved files and tools.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/ai-solutions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#37101E] bg-[#FFF1E8] hover:bg-[#F8EDE4] rounded-xl shadow-subtle transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFBAC6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#37101E] group"
              >
                <span>Explore AI Solutions</span>
                <span className="btn-arrow-slot" aria-hidden="true">
                  <ArrowRight className="w-4 h-4 btn-arrow-primary" />
                  <ArrowRight className="w-4 h-4 btn-arrow-incoming" />
                </span>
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
