import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Cpu, Palette, Terminal } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers — Build Software, Data & AI Systems With DataBuks",
  description:
    "Explore engineering, AI/data, and design builder tracks at DataBuks (Nagpur, India & Remote). Submit your GitHub or portfolio.",
  alternates: { canonical: "/careers" },
};

const TRACKS = [
  {
    id: "fullstack-ts",
    title: "Full-Stack TypeScript & Next.js Engineer",
    mode: "Nagpur / Remote",
    focus: "Next.js, React, PostgreSQL, REST APIs, performance optimization, structured data.",
    icon: Code2,
  },
  {
    id: "ai-data-engineer",
    title: "Applied AI & Data Workflow Engineer",
    mode: "Nagpur / Remote",
    focus: "Retrieval pipelines (RAG), relational data modeling, evaluation tooling, deterministic webhooks.",
    icon: Cpu,
  },
  {
    id: "product-ui-engineer",
    title: "Product Designer & Frontend Architect",
    mode: "Nagpur / Remote",
    focus: "Design systems, Tailwind CSS, accessibility (WCAG AA), clean technical interfaces.",
    icon: Palette,
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="bg-[#0A1F44] text-white py-16 lg:py-24 border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
            Careers at DataBuks
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Engineering craftsmanship over corporate hierarchy.
          </h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            Based in Nagpur, India with flexible collaboration, we look for engineers and designers who care about clean code, relational data modeling, and shipping real software directly for clients.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F4F6FA] dark:bg-[#071226]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-bold">Open Builder Tracks</h2>
              <p className="text-sm text-[#475569] dark:text-slate-300">
                Send links to live deployments, repositories, or case work via our contact intake.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRACKS.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.id}
                  className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] shadow-card flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Icon className="w-6 h-6 text-[#007CC3]" />
                      <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#F4F6FA] dark:bg-[#071226]">
                        {t.mode}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold">{t.title}</h3>
                    <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                      {t.focus}
                    </p>
                  </div>
                  <Link
                    href={`/contact?service=careers-${t.id}`}
                    className="btn-navy text-sm py-2.5 px-4 justify-center"
                  >
                    <span>Share Profile / Portfolio</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="p-7 rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Terminal className="w-6 h-6 text-[#007CC3] shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg">Don&apos;t see your exact specialty?</h3>
                <p className="text-sm text-[#475569] dark:text-slate-300">
                  We review strong general applications year-round at contact@databuks.org.
                </p>
              </div>
            </div>
            <Link href="/contact?service=careers-general" className="btn-warm shrink-0">
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
