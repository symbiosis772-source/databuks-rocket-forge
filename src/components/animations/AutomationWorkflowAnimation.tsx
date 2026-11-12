import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Workflow, CheckCircle2, MessageSquare, Database, RotateCcw, ArrowRight } from "lucide-react";

export const AutomationWorkflowAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const [step, setStep] = useState(prefersReducedMotion ? 4 : 1);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStep(4);
      return;
    }
    setStep(1);
    const t2 = setTimeout(() => setStep(2), 1000);
    const t3 = setTimeout(() => setStep(3), 2200);
    const t4 = setTimeout(() => setStep(4), 3500);
    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [cycle, prefersReducedMotion]);

  return (
    <div className="rounded-2xl border border-[#DADADA] dark:border-[#303030] bg-[#FFFFFF] dark:bg-[#171717] p-4 sm:p-6 shadow-card transition-colors duration-200">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#DADADA] dark:border-[#303030] gap-2 mb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#555555] dark:text-[#B5B5B5] block">
            Architectural Animation
          </span>
          <h3 className="text-base sm:text-lg font-bold text-[#111111] dark:text-[#F5F5F5]">
            Enquiry Validation → CRM Sync → Instant Alert
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setCycle((c) => c + 1)}
          className="p-1.5 rounded-lg border border-[#DADADA] dark:border-[#303030] text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5] text-xs font-mono inline-flex items-center gap-1 focus-ring"
          title="Replay automation"
          aria-label="Replay automation"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Replay</span>
        </button>
      </div>

      {/* Main Animated Stages Canvas */}
      <div
        key={cycle}
        className="relative bg-[#FAFAFA] dark:bg-[#090909] rounded-xl p-4 sm:p-5 border border-[#DADADA] dark:border-[#303030] overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 relative">
          {/* Node 1: Inbound Enquiry */}
          <motion.div
            animate={{
              borderColor: step >= 1 ? "currentColor" : undefined,
              scale: step === 1 ? 1.02 : 1,
            }}
            className={`p-3.5 rounded-xl border transition-all ${
              step >= 1
                ? "bg-[#FFFFFF] dark:bg-[#171717] border-[#111111] dark:border-[#F5F5F5] shadow-xs"
                : "bg-[#FFFFFF] dark:bg-[#171717] border-[#DADADA] dark:border-[#303030]"
            }`}
          >
            <div className="flex items-center justify-between pb-1.5 border-b border-[#DADADA] dark:border-[#303030]">
              <span className="text-[10px] font-mono uppercase text-[#555555] dark:text-[#B5B5B5]">Step 01</span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] text-[#111111] dark:text-[#F5F5F5]">
                Webhook
              </span>
            </div>
            <div className="pt-2 space-y-1">
              <div className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                Inbound Lead Capture
              </div>
              <p className="text-[10px] text-[#555555] dark:text-[#B5B5B5] leading-relaxed">
                Form payload received via encrypted REST endpoint.
              </p>
              <div className="pt-1 text-[10px] font-mono text-[#111111] dark:text-[#F5F5F5]">
                ✓ Payload Decoded
              </div>
            </div>
          </motion.div>

          {/* Node 2: Validation & CRM Sync */}
          <motion.div
            animate={{
              borderColor: step >= 2 ? "currentColor" : undefined,
              scale: step === 2 ? 1.02 : 1,
            }}
            className={`p-3.5 rounded-xl border transition-all ${
              step >= 2
                ? "bg-[#FFFFFF] dark:bg-[#171717] border-[#111111] dark:border-[#F5F5F5] shadow-xs"
                : "bg-[#FFFFFF] dark:bg-[#171717] border-[#DADADA] dark:border-[#303030]"
            }`}
          >
            <div className="flex items-center justify-between pb-1.5 border-b border-[#DADADA] dark:border-[#303030]">
              <span className="text-[10px] font-mono uppercase text-[#555555] dark:text-[#B5B5B5]">Step 02</span>
              <span
                className={`text-[9px] font-mono px-1.5 py-0.2 rounded ${
                  step >= 2
                    ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#111111]"
                    : "bg-[#FAFAFA] dark:bg-[#111111] text-[#666666] border border-[#DADADA] dark:border-[#303030]"
                }`}
              >
                {step >= 2 ? "Validated" : "Pending"}
              </span>
            </div>
            <div className="pt-2 space-y-1">
              <div className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                Schema & Record Sync
              </div>
              <p className="text-[10px] text-[#555555] dark:text-[#B5B5B5] leading-relaxed">
                Validates GST/tax ID, deduplicates contact in PostgreSQL.
              </p>
              <div className="pt-1 text-[10px] font-mono text-[#111111] dark:text-[#F5F5F5]">
                {step >= 2 ? "✓ Database Record #8104" : "Awaiting validation"}
              </div>
            </div>
          </motion.div>

          {/* Node 3: Team Notification */}
          <motion.div
            animate={{
              borderColor: step >= 3 ? "currentColor" : undefined,
              scale: step >= 3 ? 1.02 : 1,
            }}
            className={`p-3.5 rounded-xl border transition-all ${
              step >= 3
                ? "bg-[#FFFFFF] dark:bg-[#171717] border-[#111111] dark:border-[#F5F5F5] shadow-sm"
                : "bg-[#FFFFFF] dark:bg-[#171717] border-[#DADADA] dark:border-[#303030]"
            }`}
          >
            <div className="flex items-center justify-between pb-1.5 border-b border-[#DADADA] dark:border-[#303030]">
              <span className="text-[10px] font-mono uppercase text-[#555555] dark:text-[#B5B5B5]">Step 03</span>
              <span
                className={`text-[9px] font-mono px-1.5 py-0.2 rounded ${
                  step >= 3
                    ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#111111]"
                    : "bg-[#FAFAFA] dark:bg-[#111111] text-[#666666] border border-[#DADADA] dark:border-[#303030]"
                }`}
              >
                {step >= 3 ? "Dispatched" : "Queued"}
              </span>
            </div>
            <div className="pt-2 space-y-1">
              <div className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                Direct Team Handover
              </div>
              <p className="text-[10px] text-[#555555] dark:text-[#B5B5B5] leading-relaxed">
                Sends formatted context to WhatsApp Business & on-duty rep.
              </p>
              <div className="pt-1 text-[10px] font-mono text-[#111111] dark:text-[#F5F5F5]">
                {step >= 3 ? "✓ WhatsApp Alert Sent" : "Waiting for sync"}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="text-[11px] text-[#555555] dark:text-[#B5B5B5] mt-3">
        Automate routine data entry, order notifications, and internal handovers across WhatsApp, CRM, and internal databases.
      </div>
    </div>
  );
};

export default AutomationWorkflowAnimation;
