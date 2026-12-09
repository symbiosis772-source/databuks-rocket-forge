import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, ShieldCheck, RotateCcw } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

export const AiArchitectureDiagrams: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"rag" | "agent" | "automation">("rag");
  const { containerRef, step, prefersReducedMotion, replay } = useArtworkPlayback(4, 550);

  const architectures = {
    rag: {
      title: "Knowledge Search (RAG)",
      description:
        "Question → Permitted knowledge sources → Relevant passages → Answer with references",
      steps: [
        {
          label: "Question",
          detail: "Staff or customer asks a question via web portal or chat",
          tag: "Input",
        },
        {
          label: "Permitted sources",
          detail: "Respects user roles across approved manuals and guides",
          tag: "Access Check",
        },
        {
          label: "Relevant passages",
          detail: "Finds matching sections from indexed company materials",
          tag: "Retrieval",
        },
        {
          label: "Answer with references",
          detail: "Drafts a clear reply linking back to source pages",
          tag: "Output",
        },
      ],
      safeguard:
        "If supporting documents are missing, the assistant states what it could not find instead of guessing.",
    },
    agent: {
      title: "AI Agents",
      description: "Request → Agreed tool action → Review where needed → Result",
      steps: [
        {
          label: "Request",
          detail: "Customer asks to check availability or update an enquiry",
          tag: "Input",
        },
        {
          label: "Agreed tool action",
          detail: "Reads or prepares records within defined permissions",
          tag: "Connected Tool",
        },
        {
          label: "Review where needed",
          detail: "Sensitive changes pause for explicit human approval",
          tag: "Human Review",
        },
        {
          label: "Result",
          detail: "Confirmed outcome logged and shared clearly",
          tag: "Confirmed",
        },
      ],
      safeguard:
        "Agents operate strictly inside agreed tool permissions and hand off edge cases to your staff.",
    },
    automation: {
      title: "Workflow Automation",
      description: "Trigger → Validation → Connected tools → Notification",
      steps: [
        {
          label: "Trigger",
          detail: "Form submission, schedule or webhook event arrives",
          tag: "Event",
        },
        {
          label: "Detail check",
          detail: "Formats phone numbers, checks fields and prevents duplicates",
          tag: "Rule Check",
        },
        {
          label: "Connected tools",
          detail: "Updates CRM records, spreadsheets or billing drafts",
          tag: "System Sync",
        },
        {
          label: "Notification",
          detail: "Alerts the right team member via WhatsApp or email",
          tag: "Alert",
        },
      ],
      safeguard:
        "Follows predictable deterministic rules with error alerts when an external service is unavailable.",
    },
  };

  const current = architectures[activeTab];

  const handleSelectTab = (tab: "rag" | "agent" | "automation") => {
    setActiveTab(tab);
    replay();
  };

  return (
    <div
      ref={containerRef}
      className="p-5 sm:p-7 md:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] shadow-card space-y-6 text-[#202640] dark:text-[#FAF8F3] transition-colors duration-200"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#D6DDEA] dark:border-[#313C59]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#3D429D] dark:text-[#C8CBFF] block">
            Illustrative Flows
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-[#202640] dark:text-[#FAF8F3]">
            How custom AI and automation systems work
          </h3>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#FAF8F3] dark:bg-[#14182A] border border-[#D6DDEA] dark:border-[#313C59]"
          role="tablist"
          aria-label="Workflow architecture examples"
        >
          {(
            [
              { id: "rag", label: "RAG Systems" },
              { id: "agent", label: "AI Agents" },
              { id: "automation", label: "Automation" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => handleSelectTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 focus-ring ${
                activeTab === tab.id
                  ? "bg-[#3D429D] text-white dark:bg-[#C8CBFF] dark:text-[#14182A] shadow-subtle"
                  : "text-[#505B72] dark:text-[#B8C3DC] hover:text-[#3D429D] dark:hover:text-[#FAF8F3]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
        <div className="font-semibold text-[#202640] dark:text-[#FAF8F3]">
          {current.description}
        </div>
        <button
          type="button"
          onClick={replay}
          className="self-start sm:self-center p-1.5 px-2.5 rounded-lg border border-[#D6DDEA] dark:border-[#313C59] text-xs font-medium text-[#505B72] dark:text-[#B8C3DC] hover:text-[#3D429D] dark:hover:text-[#C8CBFF] hover:border-[#3D429D] dark:hover:border-[#C8CBFF] inline-flex items-center gap-1 focus-ring"
          aria-label="Replay diagram"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay</span>
        </button>
      </div>

      {/* Pale Sky-Blue Workflow Stage */}
      <div className="relative bg-[#E4EFFA] dark:bg-[#14182A] rounded-2xl p-4 sm:p-6 border border-[#D6DDEA] dark:border-[#313C59]">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {current.steps.map((st, i) => {
            const active = step >= i + 1 || prefersReducedMotion;
            return (
              <React.Fragment key={`${activeTab}-${st.label}`}>
                <motion.div
                  initial={false}
                  animate={{
                    opacity: active ? 1 : 0.65,
                  }}
                  transition={{ duration: 0.35, ease: MOTION_EASE }}
                  className={`flex-1 p-4 rounded-xl border space-y-2 transition-colors ${
                    active
                      ? "bg-[#FFFFFF] dark:bg-[#1E253C] border-[#3D429D]/45 dark:border-[#C8CBFF]/60 shadow-subtle"
                      : "bg-[#FAF8F3]/85 dark:bg-[#1E253C]/70 border-[#D6DDEA] dark:border-[#313C59]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono pb-1.5 border-b border-[#D6DDEA] dark:border-[#313C59]">
                    <span className="text-[#3D429D] dark:text-[#C8CBFF] font-bold">0{i + 1}</span>
                    <span className="px-2 py-0.5 rounded bg-[#EBEAFC] dark:bg-[#14182A] text-[#3D429D] dark:text-[#B8C3DC] border border-[#D6DDEA] dark:border-[#313C59]">
                      {st.tag}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#202640] dark:text-[#FAF8F3]">
                    {st.label}
                  </div>
                  <div className="text-[11px] text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
                    {st.detail}
                  </div>
                </motion.div>

                {i < current.steps.length - 1 && (
                  <div className="flex items-center justify-center shrink-0 text-[#3D429D] dark:text-[#C8CBFF] py-0.5 lg:py-0">
                    <ArrowRight className="w-4 h-4 hidden lg:block" />
                    <ArrowDown className="w-4 h-4 lg:hidden" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="mt-5 p-3.5 rounded-xl bg-[#FFFFFF] dark:bg-[#1E253C] border border-[#D6DDEA] dark:border-[#313C59] flex items-start gap-2.5 text-xs text-[#505B72] dark:text-[#B8C3DC]">
          <ShieldCheck className="w-4 h-4 text-[#3D429D] dark:text-[#C8CBFF] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#202640] dark:text-[#FAF8F3]">Design Boundary:</strong>{" "}
            {current.safeguard}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiArchitectureDiagrams;
