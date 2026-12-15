import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing access to DataBuks websites, concept previews, and consultation requests.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="py-16 lg:py-20 bg-white dark:bg-[#071226]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 border-b border-[#E2E8F0] dark:border-[#1E3A6D] pb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3]">Legal</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Terms of Use</h1>
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            Last updated: December 2026 • {siteConfig.brand.legalName}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A1F44] dark:text-white">1. Scope of Website Information</h2>
            <p>
              Content published on {siteConfig.brand.websiteUrl} provides general service overview information and case study summaries. Formal engineering engagements are governed solely by mutually signed written project scopes and agreements.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A1F44] dark:text-white">2. Upcoming Product Previews</h2>
            <p>
              In-house tools marked &ldquo;Coming soon&rdquo; (including Sales Agent and Customizable Voice Agent) remain under active development; availability, integrations, and configuration terms are confirmed individually upon release.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A1F44] dark:text-white">3. Intellectual Property</h2>
            <p>
              All DataBuks trademarks, custom documentation, and case study screenshots are owned by {siteConfig.brand.legalName} or displayed as factual references to completed work.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
