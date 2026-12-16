import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { portfolioProjects } from "@/data/portfolioData";
import { MOTION_EASE, RevealGroup } from "@/components/motion/MotionPrimitives";

export const WorkInvitation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const selected = portfolioProjects.slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 space-y-12">
        <RevealGroup className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Websites, portals and systems we have shipped
            </h2>
            <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed">
              Verified client deployments with full scope notes, architecture stacks, and live links.
            </p>
          </div>

          <Link
            to="/portfolio"
            className="btn-secondary px-5 py-2.5 text-sm shrink-0 group self-start md:self-auto"
          >
            <span>Explore Full Portfolio (12)</span>
            <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
          </Link>
        </RevealGroup>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {selected.map((proj, idx) => {
            const colSpan =
              idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
            return (
              <motion.article
                key={proj.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: MOTION_EASE }}
                className={`${colSpan} group card-interactive overflow-hidden flex flex-col`}
              >
                <div className="relative h-56 sm:h-64 overflow-hidden bg-[#F1F5F9] border-b border-[#E4E4E7]">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-[11px] font-semibold">
                        {proj.category}
                      </span>
                      <span className="text-xs font-medium text-[#475569]">{proj.industry}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {proj.name}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed line-clamp-2">
                      {proj.shortSummary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#E4E4E7]">
                    <Link
                      to={`/portfolio/${proj.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-4 h-4 btn-arrow-shift" />
                    </Link>

                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkInvitation;
