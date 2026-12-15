import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie and local storage transparency for DataBuks Technology Services.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <section className="py-16 lg:py-20 bg-white dark:bg-[#071226]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 border-b border-[#E2E8F0] dark:border-[#1E3A6D] pb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3]">Legal</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Cookie &amp; Storage Policy</h1>
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            Last updated: December 2026 • {siteConfig.brand.legalName}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A1F44] dark:text-white">Essential Preferences</h2>
            <p>
              This application uses browser local storage strictly for functional preferences — preserving your Light/Dark mode choice (`databuks_enterprise_theme`) and your recent Databuks Assistant session messages (`databuks_assistant_sessions_v1`).
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0A1F44] dark:text-white">No Advertising Trackers</h2>
            <p>
              We do not run cross-site behavioural ad trackers. You may clear local storage anytime via your browser privacy settings.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
