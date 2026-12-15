import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insightsData } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights & Engineering Briefings",
  description:
    "Technical articles by DataBuks covering Answer Engine Optimization (AEO), grounded RAG architectures, operational portals, and deterministic automation.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <section className="bg-[#0A1F44] text-white py-16 lg:py-24 border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
            Engineering Briefings
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">Latest Insights</h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            Practical notes from our builders on Answer Engine Optimization (AEO), grounded RAG retrieval pipelines, and custom business software architecture.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F4F6FA] dark:bg-[#071226]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {insightsData.map((art) => (
            <Link
              key={art.slug}
              href={`/insights/${art.slug}`}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] hover:border-[#007CC3] shadow-card flex flex-col"
            >
              <div className="h-56 overflow-hidden bg-[#0A1F44]">
                <img
                  src={art.image}
                  alt={art.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#007CC3] dark:text-[#38BDF8]">
                    <span>{art.tag}</span>
                    <span className="text-[#64748B] dark:text-slate-400">
                      {art.date} • {art.readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold group-hover:text-[#007CC3] dark:group-hover:text-[#38BDF8]">
                    {art.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#007CC3] dark:text-[#38BDF8]">
                  <span>Read Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
