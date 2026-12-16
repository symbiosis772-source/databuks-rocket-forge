import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, Bot, Workflow, CheckCircle2, FileText, Database } from "lucide-react";
import { MOTION_EASE, RevealGroup } from "@/components/motion/MotionPrimitives";

const AI_MODES = [
  {
    id: "rag",
    label: "Knowledge RAG",
    icon: BookOpen,
    title: "Company Knowledge Retrieval",
    summary:
      "Search approved manuals, pricing guides, and SOPs with exact section citations and clear escalation when information is unavailable.",
    steps: [
      { title: "Question Asked", detail: "Employee or customer query arrives via portal" },
      { title: "Permitted Docs Searched", detail: "Scoped strictly to authorized company files" },
      { title: "Referenced Answer", detail: "Response cites verified source documents" },
    ],
  },
  {
    id: "agent",
    label: "AI Enquiry Triage",
    icon: Bot,
    title: "Bounded AI Enquiry Qualification",
    summary:
      "Collect agreed buyer requirements, verify project scope fit, and hand complete structured context cleanly to your team.",
    steps: [
      { title: "Inbound Enquiry", detail: "Visitor selects service or asks timeline questions" },
      { title: "Context Gathered", detail: "Scope, tools, and business constraints recorded" },
      { title: "Human Handover", detail: "Delivered to your team on WhatsApp or CRM" },
    ],
  },
  {
    id: "automation",
    label: "CRM Automation",
    icon: Workflow,
    title: "Connected Workflow Automation",
    summary:
      "Separate deterministic business logic cleanly from AI interpretation so CRM entries, alerts, and daily digests remain predictable.",
    steps: [
      { title: "Trigger Event", detail: "Form submission or order update captured" },
      { title: "Schema Validation", detail: "Deterministic field formatting & de-duplication" },
      { title: "System Sync", detail: "Database updated & staff notified instantly" },
    ],
  },
] as const;

export const HomeAiSection: React.FC = () => {
  const [activeId, setActiveId] = useState<(typeof AI_MODES)[number]["id"]>("rag");
  const prefersReducedMotion = useReducedMotion();
  const activeMode = AI_MODES.find((m) => m.id === activeId) || AI_MODES[0];

  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
        <RevealGroup className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
              <span>AI Solutions Showcase</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] leading-[1.12]">
              Your business knowledge, connected to useful AI.
            </h2>

            <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed">
              Explore custom knowledge assistants, bounded AI agents, and automated workflows designed around approved company data and clear human handover.
            </p>

            {/* Interactive Tab Switcher */}
            <div className="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="AI Solution Workflows">
              {AI_MODES.map((m) => {
                const Icon = m.icon;
                const active = m.id === activeId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(m.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all duration-150 focus-ring ${
                      active
                        ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm"
                        : "bg-[#FAFAFC] text-[#475569] border-[#E4E4E7] hover:bg-[#EFF6FF] hover:text-[#2563EB] hover:border-[#DBEAFE]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <Link to="/ai-solutions" className="btn-primary px-6 py-3 text-sm group">
                <span>Explore 12 AI Solution Examples</span>
                <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Interactive Live Pipeline Preview */}
          <div className="lg:col-span-7 w-full">
            <div className="rounded-3xl bg-gradient-to-br from-[#FAFAFC] via-[#EFF6FF]/65 to-[#EEF2FF]/75 border border-[#E4E4E7] p-6 sm:p-8 shadow-card">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E4E4E7]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] inline-flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5" />
                  Illustrative Workflow
                </span>
                <span className="text-xs font-medium text-[#475569] bg-white px-2.5 py-0.5 rounded-full border border-[#E4E4E7]">
                  Interactive preview
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                  className="space-y-6"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-[#0F172A]">{activeMode.title}</h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{activeMode.summary}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {activeMode.steps.map((step, i) => (
                      <div
                        key={step.title}
                        className="p-4 rounded-2xl bg-white border border-[#E4E4E7] shadow-subtle space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB]">
                            0{i + 1}
                          </span>
                          {i === activeMode.steps.length - 1 ? (
                            <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                          ) : (
                            <FileText className="w-4 h-4 text-[#94A3B8]" />
                          )}
                        </div>
                        <div className="text-sm font-bold text-[#0F172A]">{step.title}</div>
                        <p className="text-xs text-[#475569] leading-relaxed">{step.detail}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
};

export default HomeAiSection;
