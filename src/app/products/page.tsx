import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, Bot, Mic } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Products by DataBuks — Sales Agent & Voice Agent",
  description:
    "Explore DataBuks upcoming in-house AI products currently in active development: Sales Agent and Customizable Voice Agent.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-[#0A1F44] text-white py-16 lg:py-24 border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
            In-House Products
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">Products by DataBuks</h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            Alongside custom client software engagements, our R&amp;D team is developing focused AI communication tools. Both products are currently marked Coming soon.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F4F6FA] dark:bg-[#071226]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {siteConfig.inHouseProducts.map((prod, idx) => (
            <div
              key={prod.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] p-6 sm:p-10 shadow-card"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#007CC3]/15 text-[#007CC3] dark:text-[#38BDF8] border border-[#007CC3]/30">
                    {prod.badge}
                  </span>
                  <span className="text-xs font-mono text-[#64748B]">Product 0{idx + 1}</span>
                </div>

                <h2 className="text-3xl font-bold flex items-center gap-2.5">
                  {idx === 0 ? (
                    <Bot className="w-7 h-7 text-[#007CC3]" />
                  ) : (
                    <Mic className="w-7 h-7 text-[#007CC3]" />
                  )}
                  <span>{prod.name}</span>
                </h2>
                <p className="text-base font-semibold text-[#007CC3] dark:text-[#38BDF8]">
                  {prod.headline}
                </p>
                <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                  {prod.description}
                </p>

                <ul className="space-y-2.5">
                  {prod.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[#007CC3] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={`/contact?service=${prod.id}`}
                    className="btn-warm text-sm py-2.5 px-5"
                  >
                    <span>Enquire About {prod.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={prod.prototypeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-navy text-sm py-2.5 px-5"
                  >
                    <span>Preview Prototype</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D] bg-[#0A1F44]">
                <img
                  src={idx === 0 ? "/images/stock/service-ai.webp" : "/images/stock/service-automation.webp"}
                  alt={`${prod.name} concept illustration`}
                  className="w-full h-72 object-cover"
                />
                <div className="px-4 py-3 text-xs text-slate-300 bg-[#051126] flex items-center justify-between">
                  <span>Concept Preview — {prod.name}</span>
                  <span className="text-[#38BDF8] font-semibold">In Active R&amp;D</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
