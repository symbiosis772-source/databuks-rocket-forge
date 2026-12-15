import type { Metadata } from "next";
import { CaseStudiesGallery } from "@/components/portfolio/CaseStudiesGallery";

export const metadata: Metadata = {
  title: "Case Studies & Client Portfolio",
  description:
    "Explore 12 documented client case studies delivered by DataBuks across B2B distribution, biotech manufacturing, real estate, education, fintech, and e-commerce.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-[#0A1F44] text-white py-16 lg:py-24 border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
            Published Client Work
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">Case Studies &amp; Deliveries</h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            Real portals, operational ERPs, e-commerce stores, and financial interfaces built and shipped by DataBuks.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F4F6FA] dark:bg-[#071226]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <CaseStudiesGallery />
        </div>
      </section>
    </>
  );
}
