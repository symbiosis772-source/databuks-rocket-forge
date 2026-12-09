import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FolderKanban } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const WorkInvitation: React.FC = () => {
  return (
    <section className="bg-[#EDF1FC] dark:bg-[#10172A] py-14 md:py-20 border-b border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
        <RevealGroup>
          <div className="rounded-3xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] p-8 md:p-12 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] text-[#15203A] dark:text-[#F4F7FF] text-xs font-semibold tracking-wider uppercase">
                <FolderKanban className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" />
                <span>Client Work & Case Studies</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF]">
                Explore real websites, portals and systems we have built.
              </h2>
              <p className="text-base text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                Visit our portfolio to review project screenshots, scope details, and how we solved specific business requirements across industries.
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
