import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bot, FileText, CheckCircle2, RotateCcw, Search, ShieldCheck } from "lucide-react";

export const AiRagAssistantAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const [step, setStep] = useState(prefersReducedMotion ? 4 : 1);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStep(4);
      return;
    }
    setStep(1);
    const t2 = setTimeout(() => setStep(2), 1100);
    const t3 = setTimeout(() => setStep(3), 2300);
    const t4 = setTimeout(() => setStep(4), 3600);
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
            RAG Ingestion → Semantic Retrieval → Grounded Answer
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setCycle((c) => c + 1)}
          className="p-1.5 rounded-lg border border-[#DADADA] dark:border-[#303030] text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5] text-xs font-mono inline-flex items-center gap-1 focus-ring"
          title="Replay RAG sequence"
          aria-label="Replay RAG sequence"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Replay</span>
        </button>
      </div>

      {/* Main Animated Stage */}
      <div
        key={cycle}
        className="relative bg-[#FAFAFA] dark:bg-[#090909] rounded-xl p-4 sm:p-5 border border-[#DADADA] dark:border-[#303030] overflow-hidden space-y-3.5"
      >
        {/* 1. User / Staff Query */}
        <motion.div
          animate={{
            borderColor: step >= 1 ? "currentColor" : undefined,
          }}
          className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] flex items-center justify-between text-xs"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#111111] dark:bg-[#F5F5F5]" />
            <span className="font-semibold text-[#111111] dark:text-[#F5F5F5]">
              Question: &ldquo;What is our standard warranty policy for forged valves?&rdquo;
            </span>
          </div>
          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#FAFAFA] dark:bg-[#111111] text-[#555555] dark:text-[#B5B5B5] border border-[#DADADA] dark:border-[#303030]">
            Input Prompt
          </span>
        </motion.div>

        {/* 2. Vector Index Retrieval */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <motion.div
            animate={{
              opacity: step >= 2 ? 1 : 0.4,
              scale: step === 2 ? 1.02 : 1,
            }}
            className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] space-y-1.5"
          >
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-[#555555] dark:text-[#B5B5B5] flex items-center gap-1">
                <Search className="w-3 h-3" />
                <span>Vector Index Search</span>
              </span>
              <span className={step >= 2 ? "text-[#111111] dark:text-[#F5F5F5] font-bold" : "opacity-40"}>
                {step >= 2 ? "3 Chunks Retrieved" : "Waiting"}
              </span>
            </div>
            <div className="p-2 rounded bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] text-[10px] text-[#555555] dark:text-[#B5B5B5]">
              Found in: <strong>Technical_Manual_v2.pdf</strong> (Page 42, §4.3)
            </div>
          </motion.div>

          <motion.div
            animate={{
              opacity: step >= 3 ? 1 : 0.4,
              scale: step === 3 ? 1.02 : 1,
            }}
            className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] space-y-1.5"
          >
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-[#555555] dark:text-[#B5B5B5] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Grounded Guardrail Check</span>
              </span>
              <span className={step >= 3 ? "text-[#111111] dark:text-[#F5F5F5] font-bold" : "opacity-40"}>
                {step >= 3 ? "Passed (100% Grounded)" : "Pending"}
              </span>
            </div>
            <div className="p-2 rounded bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] text-[10px] text-[#555555] dark:text-[#B5B5B5]">
              Zero ungrounded hallucinations • strict citation bounds
            </div>
          </motion.div>
        </div>

        {/* 3. Synthesized Grounded Response with Source Citation */}
        <motion.div
          animate={{
            opacity: step >= 4 ? 1 : 0.4,
            y: step >= 4 ? 0 : 5,
          }}
          className="p-3.5 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] shadow-xs space-y-2"
        >
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#111111] dark:text-[#F5F5F5] flex items-center gap-1.5">
              <Bot className="w-4 h-4 text-[#111111] dark:text-[#F5F5F5]" />
              <span>Grounded Knowledge Assistant Response</span>
            </span>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909]">
              Verified Source
            </span>
          </div>

          <p className="text-xs text-[#111111] dark:text-[#F5F5F5] leading-relaxed">
            &ldquo;Forged steel valves carry a 24-month manufacturer defect warranty from delivery date, provided installation conforms to API 6D torque specifications.&rdquo;
          </p>

          <div className="pt-1.5 border-t border-[#DADADA] dark:border-[#303030] flex items-center justify-between text-[10px] font-mono text-[#555555] dark:text-[#B5B5B5]">
            <span className="flex items-center gap-1">
              <FileText className="w-3 h-3" />
              <span>Source: Warranty Guide 2026, Rev C (p. 18)</span>
            </span>
            <span className="underline hover:text-[#111111] dark:hover:text-white cursor-pointer">
              Open source passage →
            </span>
          </div>
        </motion.div>
      </div>
      <div className="text-[11px] text-[#555555] dark:text-[#B5B5B5] mt-3">
        Custom retrieval-augmented generation systems connected to your internal documentation, wikis, and manuals.
      </div>
    </div>
  );
};

export default AiRagAssistantAnimation;
