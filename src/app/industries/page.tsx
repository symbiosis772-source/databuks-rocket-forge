import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { industriesData } from "@/data/industries";
import { caseStudies } from "@/data/projects";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Software portals, analytics pipelines, and operational automation tailored to B2B distribution, manufacturing, biotech, real estate, education, e-commerce, and fintech.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-[#0A1F44] text-white py-16 lg:py-24 border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
            Sector Expertise
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Industries served worldwide.
          </h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            Every system DataBuks designs starts from real domain constraints — batch compliance, multi-warehouse transfers, student-parent roles, or verified property listings.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F4F6FA] dark:bg-[#071226]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {industriesData.map((ind) => {
            const example = caseStudies.find((c) => c.slug === ind.exampleProjectSlug);
            return (
              <article
                id={ind.slug}
                key={ind.slug}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] p-6 sm:p-8 shadow-card"
              >
                <div className="lg:col-span-5 h-64 rounded-xl overflow-hidden bg-[#0A1F44]">
                  <img
                    src={ind.image}
                    alt={ind.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold">{ind.name}</h2>
                  <p className="text-base font-semibold text-[#007CC3] dark:text-[#38BDF8]">
                    {ind.headline}
                  </p>
                  <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                    {ind.description}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {ind.relevantCapabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-[#007CC3] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link href="/contact" className="btn-navy text-sm py-2.5 px-5">
                      <span>Discuss Industry Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    {example && (
                      <Link
                        href={`/case-studies/${example.slug}`}
                        className="btn-outline-navy text-sm py-2.5 px-5"
                      >
                        <span>View Case Study: {example.name}</span>
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
