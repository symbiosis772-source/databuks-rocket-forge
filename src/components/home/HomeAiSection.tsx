import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import AiCapabilitiesDiagram from "@/components/illustrations/AiCapabilitiesDiagram";

export const HomeAiSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#F5F2E9] dark:bg-[#0B1513] border-b border-[#D7DFD8] dark:border-[#2F4940] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Offset Left Copy Block */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] text-[#146B58] dark:text-[#B3F5DA] text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#146B58] dark:bg-[#B3F5DA]" aria-hidden="true" />
              <span>AI Feature</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] lg:leading-[1.12] font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9]">
              Company knowledge connected to practical AI workflows.
            </h2>

            <p className="text-base sm:text-[17px] text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
              We build retrieval-augmented generation (RAG) systems, custom AI agents and connected automations shaped around your approved files and tools.
            </p>

            <div className="pt-1">
              <Link
                to="/ai-solutions"
                className="btn-primary px-6 py-3.5 text-sm sm:text-base group"
              >
                <span>Explore AI Solutions</span>
                <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Offset Right Deep-Forest Workflow Panel */}
          <div className="lg:col-span-7 w-full">
            <AiCapabilitiesDiagram />
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default HomeAiSection;
