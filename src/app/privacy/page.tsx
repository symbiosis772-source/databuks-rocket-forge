import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy practices for DataBuks Technology Services websites, enquiry forms, and Databuks Assistant.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="py-16 lg:py-20 bg-white dark:bg-[#071226]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 border-b border-[#E2E8F0] dark:border-[#1E3A6D] pb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3]">Legal</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Privacy Policy</h1>
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            Last updated: December 2026 • {siteConfig.brand.legalName}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A1F44] dark:text-white">1. Information We Collect</h2>
            <p>
              When you submit a consultation form, subscribe to briefings, or provide project contact details in Databuks Assistant, we collect the information you voluntarily submit (such as your name, work email, company name, and project description).
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A1F44] dark:text-white">2. How Information Is Used</h2>
            <p>
              Submitted enquiry information is used exclusively to review project feasibility, schedule consultations, prepare written scope proposals, and reply directly to your inquiry. We do not sell, rent, or trade visitor details to third parties.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A1F44] dark:text-white">3. Assistant &amp; Browser Storage</h2>
            <p>
              Databuks Assistant stores recent chat history and your chosen Light/Dark display preference locally in your browser&apos;s storage. Do not submit sensitive credentials, payment details, or regulated confidential records through the chat interface.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A1F44] dark:text-white">4. Contact</h2>
            <p>
              To request deletion or correction of submitted enquiry data, contact us at{" "}
              <a href={`mailto:${siteConfig.brand.email}`} className="text-[#007CC3] underline">
                {siteConfig.brand.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
