"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, ZoomIn, X } from "lucide-react";
import { caseStudies, CaseStudyItem } from "@/data/projects";

const CATEGORIES = ["All", "Apps & Software", "Websites & Commerce", "Automation & ERP", "AI & FinTech"] as const;

export const CaseStudiesGallery: React.FC = () => {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [lightbox, setLightbox] = useState<CaseStudyItem | null>(null);

  const items =
    category === "All"
      ? caseStudies
      : caseStudies.filter((c) => c.category === category);

  return (
    <>
      <div className="flex flex-wrap gap-2 pb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors focus-ring ${
              category === cat
                ? "bg-[#0A1F44] text-white dark:bg-[#007CC3]"
                : "bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] text-[#0A1F44] dark:text-slate-200 hover:border-[#007CC3]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <article
            key={item.id}
            className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] shadow-card flex flex-col"
          >
            <div className="relative h-56 overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <button
                type="button"
                onClick={() => setLightbox(item)}
                aria-label={`Inspect screenshot of ${item.name}`}
                className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#0A1F44]/85 text-white hover:bg-[#007CC3] transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                  <span>{item.category}</span>
                  <span className="text-[#64748B] dark:text-slate-400">{item.industry}</span>
                </div>
                <h2 className="text-xl font-bold">{item.name}</h2>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed line-clamp-3">
                  {item.shortSummary}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0] dark:border-[#1E3A6D]">
                <Link
                  href={`/case-studies/${item.slug}`}
                  className="text-sm font-bold text-[#007CC3] dark:text-[#38BDF8] inline-flex items-center gap-1 hover:underline"
                >
                  <span>Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#475569] dark:text-slate-300 hover:text-[#007CC3] inline-flex items-center gap-1"
                  >
                    <span>Live URL</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Screenshot Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-label={lightbox.name}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-[#051126]/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-white dark:bg-[#0E1D3B] rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D] shadow-2xl"
          >
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] dark:border-[#1E3A6D] flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">{lightbox.name}</h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400">{lightbox.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close screenshot viewer"
                className="p-2 rounded-md hover:bg-[#F4F6FA] dark:hover:bg-[#122B5B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={lightbox.image}
              alt={lightbox.name}
              className="w-full max-h-[75vh] object-contain bg-slate-100 dark:bg-[#071226]"
            />
          </div>
        </div>
      )}
    </>
  );
};
