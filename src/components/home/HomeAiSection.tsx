import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import AiCapabilitiesDiagram from "@/components/illustrations/AiCapabilitiesDiagram";

export const HomeAiSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#E4EFFA] dark:bg-[#14182A] border-b border-[#D6DDEA] dark:border-[#313C59] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Offset Left Copy Block */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBEAFC] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] text-[#3D429D] dark:text-[#C8CBFF] text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3D429D] dark:bg-[#C8CBFF]" aria-hidden="true" />
              <span>AI Feature</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] lg:leading-[1.12] font-bold tracking-tight text-[#202640] dark:text-[#FAF8F3]">
              Company knowledge connected to practical AI workflows.
            </h2>

            <p className="text-base sm:text-[17px] text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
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

          {/* Offset Right Workflow Panel */}
          <div className="lg:col-span-7 w-full">
            <AiCapabilitiesDiagram />
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default HomeAiSection;
