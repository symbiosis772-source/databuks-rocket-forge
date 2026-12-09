import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FolderKanban } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const WorkInvitation: React.FC = () => {
  return (
    <section className="bg-[#FFFAF6] dark:bg-[#2C1721] py-14 md:py-20 border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup>
          <div className="rounded-3xl bg-[#F8EDE4] dark:bg-[#1C1117] border border-[#DFCBC5] dark:border-[#65404D] p-7 sm:p-10 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] text-[#74243D] dark:text-[#EFBAC6] text-xs font-semibold tracking-wider uppercase">
                <FolderKanban className="w-3.5 h-3.5 text-[#C87D55] dark:text-[#EFBAC6]" />
                <span>Client Work & Case Studies</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2B191F] dark:text-[#FFF1E8]">
                Explore real websites, portals and tools we have delivered.
              </h2>
              <p className="text-base sm:text-[17px] text-[#665057] dark:text-[#D3B9BF] leading-relaxed">
                Browse client project screenshots and scope notes in our portfolio.
              </p>
            </div>

            <div className="shrink-0 w-full sm:w-auto">
              <Link
                to="/portfolio"
                className="w-full sm:w-auto btn-primary px-6 py-3.5 text-sm group"
              >
                <span>Explore Our Work</span>
                <span className="btn-arrow-slot" aria-hidden="true">
                  <ArrowRight className="w-4 h-4 btn-arrow-primary" />
                  <ArrowRight className="w-4 h-4 btn-arrow-incoming" />
                </span>
              </Link>
            </div>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default WorkInvitation;
