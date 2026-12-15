import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Bot } from "lucide-react";
import { enterpriseServices } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Enterprise Services — Data Analytics, AI, Web Apps, SEO & AEO",
  description:
    "Explore DataBuks engineering practices: Data Analytics & BI, AI & Machine Learning, Web & App Development, Digital Marketing & SEO, Answer Engine Optimization (AEO), Cloud Engineering, and Business Automation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.brand.websiteUrl },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.brand.websiteUrl}/services` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-[#0A1F44] text-white py-16 lg:py-24 border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
            Capabilities & Engineering Practices
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Modular technology practices engineered for measurable operations.
          </h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            Whether you need relational BI reporting, custom portals, Answer Engine Optimization (AEO), or grounded RAG AI workflows, you collaborate directly with our engineering team.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F4F6FA] dark:bg-[#071226]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {enterpriseServices.map((svc, idx) => (
            <article
              key={svc.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] p-6 sm:p-8 shadow-card"
            >
              <div className="lg:col-span-4 rounded-xl overflow-hidden bg-[#0A1F44] h-64">
                <img
                  src={svc.image}
                  alt={svc.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-mono font-bold text-[#007CC3] dark:text-[#38BDF8]">
                  Practice 0{idx + 1}
                </span>
                <h2 className="text-2xl font-bold">{svc.name}</h2>
                <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                  {svc.overview}
                </p>
                <div className="pt-2">
                  <Link href={`/services/${svc.slug}`} className="btn-navy text-sm py-2.5 px-5">
                    <span>Explore {svc.shortName}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-3 p-5 rounded-xl bg-[#F4F6FA] dark:bg-[#071226] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                  Key Deliverables
                </p>
                <ul className="space-y-2 text-xs sm:text-sm">
                  {svc.keyOfferings.map((off) => (
                    <li key={off.title} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#007CC3] shrink-0 mt-0.5" />
                      <span>{off.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          {/* Upcoming Products Banner */}
          <div className="p-7 sm:p-10 rounded-2xl bg-[#0A1F44] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                <Bot className="w-3.5 h-3.5" /> R&amp;D Division
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold">
                In-House AI Products (Coming Soon)
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Explore concept previews for our upcoming Sales Agent and Customizable Voice Agent currently in development.
              </p>
            </div>
            <Link href="/products" className="btn-warm shrink-0">
              <span>Explore AI Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
