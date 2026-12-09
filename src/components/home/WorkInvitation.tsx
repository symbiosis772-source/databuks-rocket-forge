import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FolderKanban } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const WorkInvitation: React.FC = () => {
  return (
    <section className="bg-[#F1E2D6] dark:bg-[#24191D] py-14 md:py-20 border-b border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup>
          <div className="rounded-3xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] p-8 md:p-12 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1E2D6] dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] text-[#70283D] dark:text-[#F0D5C4] text-xs font-semibold tracking-wider uppercase">
                <FolderKanban className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
                <span>Client Work & Case Studies</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE]">
                Explore websites, portals and tools we have built.
              </h2>
              <p className="text-base sm:text-[17px] text-[#302125] dark:text-[#D1BDBF] leading-relaxed">
                Visit our portfolio to see project screenshots, scope summaries, and how each solution works.
              </p>
            </div>

            <div className="shrink-0 w-full sm:w-auto">
              <Link
                to="/portfolio"
                className="w-full sm:w-auto btn-primary px-6 py-3.5 text-sm group"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
            </div>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default WorkInvitation;
