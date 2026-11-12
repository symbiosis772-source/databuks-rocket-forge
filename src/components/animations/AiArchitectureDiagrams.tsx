import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Database, Bot, Cpu, ArrowRight, ArrowDown, ShieldCheck, CheckCircle2, RotateCcw } from "lucide-react";

export const AiArchitectureDiagrams: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"rag" | "agent" | "automation">("rag");
  const [cycle, setCycle] = useState(0);

  const architectures = {
    rag: {
      title: "RAG Knowledge Architecture",
      badge: "Knowledge Systems",
      description:
        "Question → Permitted knowledge sources → Relevant passages → Answer with references",
      steps: [
        {
          label: "01. Staff / Client Question",
          detail: "Query input via Slack, WhatsApp, or portal",
          tag: "Input Prompt",
        },
        {
          label: "02. Permitted Knowledge Sources",
          detail: "Role-gated vector database query across Drive & PDFs",
          tag: "Permission Filter",
        },
        {
          label: "03. Relevant Passages",
          detail: "Semantic retrieval & re-ranking with strict thresholds",
          tag: "Vector Search",
        },
        {
          label: "04. Grounded Answer with Citations",
          detail: "Synthesized response with clickable page & clause links",
          tag: "Verified Output",
        },
      ],
      safeguard: "Explicitly refuses to answer if no permitted documents match. Zero speculative hallucination.",
    },
    agent: {
      title: "AI Agent Tool-Calling Architecture",
      badge: "Autonomous Agents",
      description:
        "Request → Agreed tool action → Review where needed → Result",
      steps: [
        {
          label: "01. Incoming Business Request",
          detail: "User request to reschedule or query stock status",
          tag: "Goal Input",
        },
        {
          label: "02. Agreed Tool Action",
          detail: "Agent queries calendar or inventory API within scoped permissions",
          tag: "Scoped Tool Call",
        },
        {
          label: "03. Human Review Where Needed",
          detail: "High-stakes operations (refunds, schedule overrides) pause for human review",
          tag: "Human-in-the-Loop",
        },
        {
          label: "04. Verified Result",
          detail: "Action confirmed and status updated across operational database",
          tag: "Action Confirmed",
        },
      ],
      safeguard: "Strict tool boundaries. The agent cannot execute destructive or out-of-scope actions without review.",
    },
    automation: {
      title: "Deterministic Business Automation",
      badge: "Workflow Automation",
      description:
        "Trigger → Validation → Connected tools → Notification",
      steps: [
        {
          label: "01. Event Trigger",
          detail: "New website enquiry, webhook, or scheduled cron timer",
          tag: "Trigger Event",
        },
        {
          label: "02. Schema Validation",
          detail: "Deterministic data check, phone normalization & deduplication",
          tag: "Rule Validation",
        },
        {
          label: "03. Connected Tools Sync",
          detail: "Record created in CRM, invoice drafted, database updated",
          tag: "API Sync",
        },
        {
          label: "04. Instant Notification",
          detail: "Formatted operational alert sent to team WhatsApp group",
          tag: "Team Alert",
        },
      ],
      safeguard: "Pure deterministic business logic. Errors trigger instant alerting to engineering on-call.",
    },
  };

  const current = architectures[activeTab];

  return (
    <div className="p-5 sm:p-7 md:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] shadow-card space-y-6">
      {/* Top Architecture Selector Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#DADADA] dark:border-[#303030]">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#555555] dark:text-[#B5B5B5] block">
            System Workflow Architecture
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-[#111111] dark:text-[#F5F5F5]">
            How Our Custom AI & Automation Systems Function
          </h3>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030]">
          <button
            type="button"
            onClick={() => {
              setActiveTab("rag");
              setCycle((c) => c + 1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "rag"
                ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909] shadow-xs"
                : "text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5]"
            }`}
          >
            RAG Systems
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("agent");
              setCycle((c) => c + 1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "agent"
                ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909] shadow-xs"
                : "text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5]"
            }`}
          >
            AI Agents
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("automation");
              setCycle((c) => c + 1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "automation"
                ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909] shadow-xs"
                : "text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5]"
            }`}
          >
            Automation
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#555555] dark:text-[#B5B5B5]">
        <div className="font-mono text-[#111111] dark:text-[#F5F5F5] font-semibold">
          {current.description}
        </div>
        <button
          type="button"
          onClick={() => setCycle((c) => c + 1)}
          className="self-start sm:self-center p-1.5 rounded-lg border border-[#DADADA] dark:border-[#303030] text-xs font-mono inline-flex items-center gap-1 hover:text-[#111111] dark:hover:text-[#F5F5F5]"
          title="Replay sequence"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay</span>
        </button>
      </div>

      {/* Main Animated Pipeline: Horizontal on Desktop, Vertical on Mobile */}
      <div
        key={`${activeTab}-${cycle}`}
        className="relative bg-[#FAFAFA] dark:bg-[#090909] rounded-xl p-4 sm:p-6 border border-[#DADADA] dark:border-[#303030] overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 relative">
          {current.steps.map((st, i) => (
            <React.Fragment key={st.label}>
              {/* Step Card */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.4 }}
                className="flex-1 p-3.5 sm:p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] shadow-xs space-y-1.5"
              >
                <div className="flex items-center justify-between text-[10px] font-mono pb-1 border-b border-[#DADADA] dark:border-[#303030]">
                  <span className="text-[#888888] dark:text-[#666666]">Node 0{i + 1}</span>
                  <span className="px-1.5 py-0.2 rounded bg-[#FAFAFA] dark:bg-[#111111] text-[#111111] dark:text-[#F5F5F5] border border-[#DADADA] dark:border-[#303030]">
                    {st.tag}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#111111] dark:text-[#F5F5F5]">
                  {st.label}
                </div>
                <div className="text-[11px] text-[#555555] dark:text-[#B5B5B5] leading-relaxed">
                  {st.detail}
                </div>
              </motion.div>

              {/* Arrow Connector */}
              {i < current.steps.length - 1 && (
                <div className="flex items-center justify-center shrink-0 text-[#888888] py-1 lg:py-0">
                  <ArrowRight className="w-4 h-4 hidden lg:block" />
                  <ArrowDown className="w-4 h-4 lg:hidden" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Safeguard Footer Banner */}
        <div className="mt-5 p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] flex items-start gap-2.5 text-xs text-[#555555] dark:text-[#B5B5B5]">
          <ShieldCheck className="w-4 h-4 text-[#111111] dark:text-[#F5F5F5] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#111111] dark:text-[#F5F5F5]">Engineering Safeguard:</strong>{" "}
            {current.safeguard}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiArchitectureDiagrams;
