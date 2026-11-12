import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bot, MessageSquare, Send, CheckCircle2, RotateCcw, ArrowRight, UserCheck } from "lucide-react";

export const SalesAgentProductAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const [step, setStep] = useState(prefersReducedMotion ? 4 : 1);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStep(4);
      return;
    }
    setStep(1);
    const t2 = setTimeout(() => setStep(2), 1200);
    const t3 = setTimeout(() => setStep(3), 2600);
    const t4 = setTimeout(() => setStep(4), 4200);
    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [cycle, prefersReducedMotion]);

  return (
    <div className="rounded-2xl border border-[#DADADA] dark:border-[#303030] bg-[#FFFFFF] dark:bg-[#171717] p-5 sm:p-7 shadow-card space-y-4 transition-colors duration-200">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#DADADA] dark:border-[#303030]">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-[#111111] dark:text-[#F5F5F5]" />
          <span className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
            Sales Agent Qualification Flow
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FAFAFA] dark:bg-[#111111] text-[#555555] dark:text-[#B5B5B5] border border-[#DADADA] dark:border-[#303030]">
            Concept preview
          </span>
          <button
            type="button"
            onClick={() => setCycle((c) => c + 1)}
            className="p-1 rounded text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5]"
            title="Replay dialogue flow"
            aria-label="Replay dialogue flow"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Dialogue Canvas */}
      <div
        key={cycle}
        className="relative bg-[#FAFAFA] dark:bg-[#090909] rounded-xl p-4 sm:p-5 border border-[#DADADA] dark:border-[#303030] space-y-3"
      >
        {/* Step 1: Inbound Visitor message */}
        <motion.div
          animate={{ opacity: step >= 1 ? 1 : 0.4 }}
          className="flex items-start gap-2.5 max-w-sm"
        >
          <div className="w-6 h-6 rounded-full bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            V
          </div>
          <div className="p-2.5 rounded-xl rounded-tl-none bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] text-xs text-[#111111] dark:text-[#F5F5F5] shadow-2xs">
            &ldquo;We need a wholesale ordering portal with GST invoices and WhatsApp alerts.&rdquo;
          </div>
        </motion.div>

        {/* Step 2: Information Gathering Agent Response */}
        <motion.div
          animate={{
            opacity: step >= 2 ? 1 : 0.3,
            y: step >= 2 ? 0 : 4,
          }}
          className="flex items-start gap-2.5 max-w-sm ml-auto flex-row-reverse"
        >
          <div className="w-6 h-6 rounded-full bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            <Bot className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5]" />
          </div>
          <div className="p-2.5 rounded-xl rounded-tr-none bg-[#F1F1F1] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] text-xs text-[#111111] dark:text-[#F5F5F5] shadow-2xs">
            {step >= 2 ? (
              <span>
                &ldquo;Got it! Roughly how many distributor accounts will need access, and what is your target launch timeline?&rdquo;
              </span>
            ) : (
              <span className="opacity-40">Agent gathering project scope...</span>
            )}
          </div>
        </motion.div>

        {/* Step 3: Visitor Reply */}
        <motion.div
          animate={{
            opacity: step >= 3 ? 1 : 0.3,
            y: step >= 3 ? 0 : 4,
          }}
          className="flex items-start gap-2.5 max-w-sm"
        >
          <div className="w-6 h-6 rounded-full bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            V
          </div>
          <div className="p-2.5 rounded-xl rounded-tl-none bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] text-xs text-[#111111] dark:text-[#F5F5F5] shadow-2xs">
            {step >= 3 ? (
              <span>&ldquo;About 80 distributors in Maharashtra, aiming to launch within 6 weeks.&rdquo;</span>
            ) : (
              <span className="opacity-40">Visitor submitting scope details...</span>
            )}
          </div>
        </motion.div>

        {/* Step 4: Structured Handover Card */}
        <motion.div
          animate={{
            opacity: step >= 4 ? 1 : 0.3,
            scale: step >= 4 ? 1 : 0.98,
          }}
          className={`p-3 rounded-xl border transition-all ${
            step >= 4
              ? "bg-[#FFFFFF] dark:bg-[#171717] border-[#111111] dark:border-[#F5F5F5] shadow-sm"
              : "bg-[#FFFFFF] dark:bg-[#171717] border-[#DADADA] dark:border-[#303030]"
          }`}
        >
          <div className="flex items-center justify-between text-xs pb-1 border-b border-[#DADADA] dark:border-[#303030]">
            <span className="font-bold text-[#111111] dark:text-[#F5F5F5] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#111111] dark:text-[#F5F5F5]" />
              <span>Qualified Lead Package Compiled</span>
            </span>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909]">
              {step >= 4 ? "Routed to WhatsApp" : "Structuring..."}
            </span>
          </div>
          <div className="pt-2 text-[11px] text-[#555555] dark:text-[#B5B5B5] space-y-0.5 font-mono">
            <div>• Scope: B2B Wholesale Portal (80 distributor nodes)</div>
            <div>• Timeline: 6 weeks • Target: Maharashtra regional node</div>
            <div className="text-[#111111] dark:text-[#F5F5F5] font-semibold">
              ✓ Context & Phone passed directly to human sales team
            </div>
          </div>
        </motion.div>
      </div>

      <p className="text-xs text-[#555555] dark:text-[#B5B5B5] text-center">
        Concept preview: Autonomous enquiry qualification with direct CRM and WhatsApp handover.
      </p>
    </div>
  );
};

export default SalesAgentProductAnimation;
