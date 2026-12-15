"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { enterpriseServices } from "@/data/services";
import { industriesData } from "@/data/industries";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "newsletter" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to subscribe.");
      setStatus("success");
      setFeedback(data.message);
      setEmail("");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Subscription failed.");
    }
  };

  return (
    <footer className="bg-[#051126] text-white border-t border-[#122B5B]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <img
                src="/images/brand/databuks-logo-light.png"
                alt="Databuks"
                width={154}
                height={40}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {siteConfig.brand.description}
            </p>

            {/* Newsletter */}
            <div className="pt-2 space-y-2.5 max-w-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                Engineering & AEO Briefings
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  aria-label="Work email for newsletter"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="flex-1 px-3.5 py-2.5 text-sm rounded-lg bg-[#0A1F44] border border-white/15 text-white placeholder:text-slate-400 focus:outline-none focus:border-[#007CC3]"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="px-4 py-2.5 rounded-lg bg-[#007CC3] hover:bg-[#0069A6] text-white text-sm font-semibold transition-colors disabled:opacity-60"
                >
                  {status === "loading" ? "..." : "Subscribe"}
                </button>
              </form>
              {status === "success" && (
                <p className="text-xs text-[#38BDF8] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{feedback}</span>
                </p>
              )}
              {status === "error" && (
                <p className="text-xs text-rose-400">{feedback}</p>
              )}
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li><Link href="/about" className="hover:text-[#38BDF8]">About Us</Link></li>
              <li><Link href="/case-studies" className="hover:text-[#38BDF8]">Case Studies</Link></li>
              <li><Link href="/insights" className="hover:text-[#38BDF8]">Insights & Blog</Link></li>
              <li><Link href="/products" className="hover:text-[#38BDF8]">AI Products</Link></li>
              <li><Link href="/careers" className="hover:text-[#38BDF8]">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-[#38BDF8]">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              {enterpriseServices.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-[#38BDF8]">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries & Offices Column */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Industries
              </h3>
              <ul className="space-y-2 text-sm text-slate-200">
                {industriesData.slice(0, 4).map((ind) => (
                  <li key={ind.slug}>
                    <Link href={`/industries#${ind.slug}`} className="hover:text-[#38BDF8]">
                      {ind.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-white/10 text-sm text-slate-300">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Studio & Direct Contact
              </h3>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#007CC3] shrink-0 mt-0.5" />
                <span>{siteConfig.brand.headquarters.summary}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#007CC3] shrink-0" />
                <a href={`mailto:${siteConfig.brand.email}`} className="hover:text-[#38BDF8]">
                  {siteConfig.brand.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#007CC3] shrink-0" />
                <a href={siteConfig.brand.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#38BDF8]">
                  {siteConfig.brand.phoneDisplay} (WhatsApp)
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Social & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-5">
            <span>© {new Date().getFullYear()} {siteConfig.brand.legalName}.</span>
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Use</Link>
            <Link href="/cookies" className="hover:text-white">Cookie Policy</Link>
          </div>

          <div className="flex items-center gap-4">
            {siteConfig.brand.social.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-[#38BDF8] font-medium transition-colors"
              >
                {soc.label}
              </a>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline font-semibold ml-2"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
