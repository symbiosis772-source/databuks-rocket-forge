import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { ContactFormClient } from "@/components/contact/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Us — Book a Software, Data or AI Consultation",
  description:
    "Contact DataBuks in Nagpur, India (working worldwide) via email, WhatsApp (+91 87886 06608), or structured project enquiry form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#0A1F44] text-white py-16 lg:py-20 border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
            Direct Consultation
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">Contact DataBuks</h1>
          <p className="text-lg text-slate-200 leading-relaxed">
            Share your project requirements or technical goals directly with our engineering leads. Consultations are available worldwide in English and Hindi.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F4F6FA] dark:bg-[#071226]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="p-8 rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D]">
                  Loading consultation form...
                </div>
              }
            >
              <ContactFormClient />
            </Suspense>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] shadow-card space-y-5">
              <h2 className="text-xl font-bold">Studio Headquarters &amp; Channels</h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#007CC3] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Nagpur Studio</p>
                    <p className="text-[#475569] dark:text-slate-300">
                      {siteConfig.brand.headquarters.summary}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#007CC3] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Email</p>
                    <a
                      href={`mailto:${siteConfig.brand.email}`}
                      className="text-[#007CC3] dark:text-[#38BDF8] hover:underline"
                    >
                      {siteConfig.brand.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#007CC3] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Phone &amp; WhatsApp</p>
                    <a
                      href={siteConfig.brand.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#007CC3] dark:text-[#38BDF8] hover:underline"
                    >
                      {siteConfig.brand.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={siteConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-navy w-full justify-center text-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Start Direct WhatsApp Chat</span>
              </a>
            </div>

            {/* Interactive Location Map (OpenStreetMap - Nagpur, India) */}
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D] bg-white dark:bg-[#0E1D3B] shadow-card">
              <iframe
                title="Nagpur Studio Region Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=79.00%2C21.08%2C79.16%2C21.20&layer=mapnik"
                className="w-full h-56 border-0"
                loading="lazy"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
