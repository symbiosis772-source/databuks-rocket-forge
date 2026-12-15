import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Globe, Code2, Cpu } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "About Us — Direct Software, Data & AI Engineering Studio",
  description:
    "Based in Nagpur, India and working worldwide, DataBuks is an engineering-first technology studio building custom applications, data pipelines, AEO, and applied AI systems.",
  alternates: { canonical: "/about" },
};

const MILESTONES = [
  {
    phase: "Web & Portal Foundations",
    detail:
      "Started shipping tailored business websites, e-commerce storefronts, and responsive institutional portals for regional and international brands.",
  },
  {
    phase: "Operational ERPs & Distribution Software",
    detail:
      "Expanded into multi-warehouse ERP tools, batch formulation compliance (Central Biotech), dealer portals (AudioTonic), and education platforms (EduManage).",
  },
  {
    phase: "Applied AI, RAG & AEO Practice",
    detail:
      "Integrated structured knowledge retrieval systems, workflow automation, and Answer Engine Optimization alongside R&D on upcoming Sales and Voice Agent products.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#0A1F44] text-white py-16 lg:py-24 border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
              About DataBuks
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              An engineering-first studio built around direct accountability.
            </h1>
            <p className="text-lg text-slate-200 leading-relaxed max-w-2xl">
              Headquartered in Nagpur, India and collaborating worldwide, {siteConfig.brand.legalName} designs dependable web platforms, BI analytics pipelines, AEO visibility architectures, and practical AI systems.
            </p>
          </div>
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/15 bg-[#051126]">
            <img
              src="/images/stock/enterprise-office.webp"
              alt="DataBuks studio collaborative planning environment"
              className="w-full h-72 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Story & Vision */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#071226] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="p-7 sm:p-9 rounded-2xl bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
              <Code2 className="w-4 h-4" /> Why We Build Differently
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">Direct Builder Collaboration</h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
              Businesses frequently face a frustrating divide: bloated agency chains where non-technical account managers relay requirements to junior subcontractors, or rigid off-the-shelf SaaS subscriptions that never match real workflows.
            </p>
            <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
              At DataBuks, you consult directly with the architects and engineers writing your software, modeling your database, and wiring your automations.
            </p>
          </div>

          <div className="p-7 sm:p-9 rounded-2xl bg-[#0A1F44] text-white space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
              <Globe className="w-4 h-4" /> Vision &amp; Ownership Standard
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">Systems You Own Completely</h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Our vision is straightforward: empower founders, distributors, manufacturers, and service leaders globally with durable custom software that stays understandable, auditable, and strictly under their ownership.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every project ships with clean repositories, documented cloud architecture, zero invented performance claims, and clear post-launch support terms.
            </p>
          </div>
        </div>
      </section>

      {/* Studio Operating Principles (Strict Factual Structure) */}
      <section className="py-16 lg:py-20 bg-[#F4F6FA] dark:bg-[#0A1F44] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
              Core Values &amp; Engineering Structure
            </span>
            <h2 className="text-3xl font-bold">How Every Engagement Is Structured</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.workingPrinciples.map((wp) => (
              <div
                key={wp.title}
                className="p-6 rounded-2xl bg-white dark:bg-[#071226] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-3 shadow-card"
              >
                <ShieldCheck className="w-6 h-6 text-[#007CC3]" />
                <h3 className="text-lg font-bold">{wp.title}</h3>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {wp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evolution Timeline */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#071226]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                Practice Evolution
              </span>
              <h2 className="text-3xl font-bold">From Websites to Applied AI &amp; AEO</h2>
            </div>
            <Link href="/contact" className="btn-warm shrink-0">
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MILESTONES.map((m, i) => (
              <div
                key={m.phase}
                className="p-6 rounded-2xl bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-3"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#007CC3] dark:text-[#38BDF8]">
                  <Cpu className="w-4 h-4" /> Stage 0{i + 1}
                </span>
                <h3 className="text-xl font-bold">{m.phase}</h3>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
