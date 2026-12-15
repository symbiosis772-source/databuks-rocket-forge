"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, MessageSquare } from "lucide-react";
import { enterpriseServices } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

const SERVICE_OPTIONS = [
  ...enterpriseServices.map((s) => ({ value: s.slug, label: s.name })),
  { value: "sales-agent", label: "Sales Agent (In-House Product Enquiry)" },
  { value: "voice-agent", label: "Customizable Voice Agent (In-House Product Enquiry)" },
  { value: "careers-general", label: "Careers / Builder Portfolio Submission" },
  { value: "general-consultation", label: "General Technical Consultation" },
];

export const ContactFormClient: React.FC = () => {
  const params = useSearchParams();
  const preselected = params.get("service") || params.get("product") || "general-consultation";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("general-consultation");
  const [requirement, setRequirement] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const normalized = preselected.toLowerCase();
    const match = SERVICE_OPTIONS.find(
      (opt) => opt.value === normalized || normalized.startsWith("careers-") && opt.value === "careers-general"
    );
    if (match) setService(match.value);
  }, [preselected]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          service,
          requirement,
          source: "contact-page",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to submit enquiry.");
      setStatus("done");
      setFeedback(data.message);
      setName("");
      setEmail("");
      setCompany("");
      setRequirement("");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Failed to submit enquiry.");
    }
  };

  if (status === "done") {
    return (
      <div className="p-8 rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#007CC3] shadow-card space-y-4">
        <CheckCircle2 className="w-10 h-10 text-[#007CC3]" />
        <h2 className="text-2xl font-bold">Enquiry Submitted</h2>
        <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
          {feedback}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="btn-navy text-sm py-2.5 px-5"
          >
            Send Another Message
          </button>
          <a
            href={siteConfig.brand.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-warm text-sm py-2.5 px-5"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] shadow-card space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F6FA] dark:bg-[#071226] border border-[#CBD5E1] dark:border-[#1E3A6D] text-sm focus:outline-none focus:border-[#007CC3]"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider">
            Work Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F6FA] dark:bg-[#071226] border border-[#CBD5E1] dark:border-[#1E3A6D] text-sm focus:outline-none focus:border-[#007CC3]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-company" className="text-xs font-bold uppercase tracking-wider">
            Company / Organisation
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F6FA] dark:bg-[#071226] border border-[#CBD5E1] dark:border-[#1E3A6D] text-sm focus:outline-none focus:border-[#007CC3]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-service" className="text-xs font-bold uppercase tracking-wider">
            Area of Interest
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F6FA] dark:bg-[#071226] border border-[#CBD5E1] dark:border-[#1E3A6D] text-sm focus:outline-none focus:border-[#007CC3]"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-requirement" className="text-xs font-bold uppercase tracking-wider">
          Project Context / Requirement *
        </label>
        <textarea
          id="contact-requirement"
          required
          rows={5}
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
          placeholder="Describe what you want to build, automate, analyze, or optimize..."
          className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F6FA] dark:bg-[#071226] border border-[#CBD5E1] dark:border-[#1E3A6D] text-sm focus:outline-none focus:border-[#007CC3]"
        />
      </div>

      {status === "error" && <p className="text-sm text-rose-500 font-medium">{feedback}</p>}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-warm text-sm sm:text-base px-7 py-3 disabled:opacity-60"
        >
          <Send className="w-4 h-4" />
          <span>{status === "submitting" ? "Submitting..." : "Submit Project Enquiry"}</span>
        </button>

        <a
          href={siteConfig.brand.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-[#007CC3] dark:text-[#38BDF8] hover:underline"
        >
          Prefer direct WhatsApp? Chat now
        </a>
      </div>
    </form>
  );
};
