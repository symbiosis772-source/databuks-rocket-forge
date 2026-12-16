import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";
import { siteConfig } from "@/config/siteConfig";

const SERVICE_PILLS = [
  "Web Platforms",
  "Custom Software",
  "AI & Automation",
  "Product Engineering",
  "Sales Agent",
  "Customizable Voice Agent",
];

export const ProjectInquiryDrawer: React.FC = () => {
  const { isOpen, closeInquiry, selectedService, setSelectedService } = useInquiry();
  const prefersReducedMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeInquiry();
    };
    if (isOpen) {
      window.addEventListener("keydown", onKey);
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeInquiry]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setCompany("");
    setDetails("");
    closeInquiry();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Discuss Your Project"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-[#0F172A]/25 backdrop-blur-sm"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? undefined : { x: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg bg-white h-full border-l border-[#E4E4E7] shadow-elevated flex flex-col justify-between overflow-y-auto"
          >
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] pb-5">
                <div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-[11px] font-semibold tracking-wider uppercase">
                    Project Scoping
                  </span>
                  <h2 className="text-2xl font-bold text-[#0F172A] mt-2">
                    Discuss Your Project
                  </h2>
                  <p className="text-sm text-[#475569] mt-1">
                    Share what you are looking to build. Speak directly with our engineering team.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Close enquiry drawer"
                  className="p-2 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors focus-ring"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-[#EFF6FF]/60 border border-[#DBEAFE] space-y-4">
                  <div className="w-10 h-10 rounded-full bg-[#2563EB] text-white flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A]">Request prepared</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Thank you, {name}. Our engineers in Nagpur review every scoped inquiry directly (interest noted:{" "}
                    <strong className="text-[#0F172A]">{selectedService}</strong>). You can also send this summary right away on WhatsApp or visit our full contact page.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`${siteConfig.brand.whatsappUrl}%20(${encodeURIComponent(selectedService)})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary px-5 py-2.5 text-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="btn-secondary px-5 py-2.5 text-sm"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Select Focus Area
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_PILLS.map((pill) => {
                        const active = selectedService === pill;
                        return (
                          <button
                            key={pill}
                            type="button"
                            onClick={() => setSelectedService(pill)}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 focus-ring ${
                              active
                                ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm"
                                : "bg-[#FAFAFC] text-[#475569] border-[#E4E4E7] hover:bg-[#EFF6FF] hover:text-[#2563EB] hover:border-[#DBEAFE]"
                            }`}
                          >
                            {pill}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="drawer-name" className="text-xs font-semibold text-[#0F172A]">
                      Full Name *
                    </label>
                    <input
                      id="drawer-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFC] border border-[#E4E4E7] text-sm text-[#0F172A] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label htmlFor="drawer-email" className="text-xs font-semibold text-[#0F172A]">
                        Email Address *
                      </label>
                      <input
                        id="drawer-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFC] border border-[#E4E4E7] text-sm text-[#0F172A] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="drawer-company" className="text-xs font-semibold text-[#0F172A]">
                        Company
                      </label>
                      <input
                        id="drawer-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFC] border border-[#E4E4E7] text-sm text-[#0F172A] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="drawer-details" className="text-xs font-semibold text-[#0F172A]">
                      Project Details *
                    </label>
                    <textarea
                      id="drawer-details"
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Briefly describe what you want to build or automate..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAFC] border border-[#E4E4E7] text-sm text-[#0F172A] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE]"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full py-3.5 text-sm group">
                    <span>Submit Project Enquiry</span>
                    <ArrowRight className="w-4 h-4 btn-arrow-shift" />
                  </button>
                </form>
              )}
            </div>

            <div className="p-6 bg-[#FAFAFC] border-t border-[#E4E4E7] flex items-center justify-between text-xs text-[#475569]">
              <span>Prefer the dedicated enquiry page?</span>
              <Link
                to="/contact"
                onClick={resetAndClose}
                className="font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
              >
                <span>Open /contact</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectInquiryDrawer;
