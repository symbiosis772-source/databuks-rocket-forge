import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FolderKanban } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";

export const WorkInvitation: React.FC = () => {
  return (
    <section className="bg-[#FFFFFF] dark:bg-[#14182A] py-14 md:py-20 border-b border-[#D6DDEA] dark:border-[#313C59] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup>
          <div className="rounded-2xl bg-[#E4EFFA] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] p-7 sm:p-10 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59] text-[#3D429D] dark:text-[#C8CBFF] text-xs font-semibold tracking-wider uppercase">
                <FolderKanban className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Client Work & Case Studies</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#202640] dark:text-[#FAF8F3]">
                Explore real websites, portals and tools we have delivered.
              </h2>
              <p className="text-base sm:text-[17px] text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
                Browse client project screenshots and scope notes in our portfolio.
              </p>
            </div>

            <div className="shrink-0 w-full sm:w-auto">
              <Link
                to="/portfolio"
                className="w-full sm:w-auto btn-primary px-6 py-3.5 text-sm group"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default WorkInvitation;
