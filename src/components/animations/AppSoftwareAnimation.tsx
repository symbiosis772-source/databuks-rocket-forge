import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Layers, Smartphone, Database, CheckCircle2, RotateCcw, ArrowRight } from "lucide-react";

export const AppSoftwareAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const [step, setStep] = useState(prefersReducedMotion ? 3 : 1);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStep(3);
      return;
    }
    setStep(1);
    const t2 = setTimeout(() => setStep(2), 1200);
    const t3 = setTimeout(() => setStep(3), 2800);
    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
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
            User Action to Operational Dashboard Dispatch
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setCycle((c) => c + 1)}
          className="p-1.5 rounded-lg border border-[#DADADA] dark:border-[#303030] text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5] text-xs font-mono inline-flex items-center gap-1 focus-ring"
          title="Replay sequence"
          aria-label="Replay sequence"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Replay</span>
        </button>
      </div>

      {/* Interactive Workflow Canvas */}
      <div
        key={cycle}
        className="relative bg-[#FAFAFA] dark:bg-[#090909] rounded-xl p-4 sm:p-5 border border-[#DADADA] dark:border-[#303030] overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* 1. Mobile App Screen / User Trigger (4 Cols) */}
          <div className="lg:col-span-4 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] p-3 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-[10px] pb-1.5 border-b border-[#DADADA] dark:border-[#303030]">
              <span className="font-bold text-[#111111] dark:text-[#F5F5F5] flex items-center gap-1">
                <Smartphone className="w-3 h-3" />
                <span>Field Portal</span>
              </span>
              <span className="text-[9px] font-mono text-[#555555]">Driver App</span>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-semibold text-[#111111] dark:text-[#F5F5F5]">
                New Dispatch Action
              </div>

              {/* Action Trigger Card */}
              <motion.div
                animate={{
                  scale: step === 1 ? [1, 1.03, 1] : 1,
                  borderColor: step >= 2 ? "currentColor" : undefined,
                }}
                transition={{ duration: 0.4 }}
                className={`p-2.5 rounded-lg border text-xs transition-colors ${
                  step >= 2
                    ? "bg-[#FAFAFA] dark:bg-[#111111] border-[#111111] dark:border-[#F5F5F5]"
                    : "bg-[#FFFFFF] dark:bg-[#171717] border-[#DADADA] dark:border-[#303030]"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span>Batch #4092</span>
                  <span className={step >= 2 ? "text-[#111111] dark:text-[#F5F5F5] font-bold" : "text-[#888888]"}>
                    {step >= 2 ? "Submitted" : "Trigger Tap"}
                  </span>
                </div>
                <div className="text-[10px] text-[#555555] dark:text-[#B5B5B5] mt-0.5">
                  500 Valves • Delivery Zone 2
                </div>
              </motion.div>
            </div>
          </div>

          {/* Dynamic Flow Arrow (Desktop 1 Col / Mobile Down) */}
          <div className="lg:col-span-1 flex items-center justify-center text-[#555555] dark:text-[#B5B5B5]">
            <motion.div
              animate={{ x: step >= 2 ? [0, 4, 0] : 0 }}
              transition={{ repeat: step === 2 ? Infinity : 0, duration: 0.8 }}
            >
              <ArrowRight className="w-5 h-5 hidden lg:block" />
            </motion.div>
          </div>

          {/* 2. Organized Operational Dashboard (7 Cols) */}
          <div className="lg:col-span-7 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] p-3.5 sm:p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#DADADA] dark:border-[#303030]">
              <div className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5]" />
                <span className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                  Operations Dashboard & Database
                </span>
              </div>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#FAFAFA] dark:bg-[#111111] text-[#555555] dark:text-[#B5B5B5] border border-[#DADADA] dark:border-[#303030]">
                Live Sync
              </span>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 rounded-lg bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030]">
                <div className="text-[9px] text-[#555555] dark:text-[#B5B5B5]">Active Tasks</div>
                <div className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                  {step >= 2 ? "25 Tasks" : "24 Tasks"}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030]">
                <div className="text-[9px] text-[#555555] dark:text-[#B5B5B5]">Dispatched</div>
                <div className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                  {step >= 3 ? "19 Orders" : "18 Orders"}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030]">
                <div className="text-[9px] text-[#555555] dark:text-[#B5B5B5]">Sync SLA</div>
                <div className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">&lt; 150ms</div>
              </div>
            </div>

            {/* Live Queue Record */}
            <motion.div
              animate={{
                opacity: step >= 2 ? 1 : 0.5,
                y: step >= 2 ? 0 : 4,
              }}
              className="p-2.5 rounded-lg bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${
                    step >= 3 ? "text-[#111111] dark:text-[#F5F5F5]" : "text-[#888888]"
                  }`}
                />
                <span className="font-semibold text-[#111111] dark:text-[#F5F5F5]">
                  Batch #4092 assigned to Bay 3
                </span>
              </div>
              <span
                className={`text-[9px] font-mono px-2 py-0.5 rounded ${
                  step >= 3
                    ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909]"
                    : "bg-[#EAEAEA] dark:bg-[#222222] text-[#666666]"
                }`}
              >
                {step >= 3 ? "Verified & Queued" : "Processing"}
              </span>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="text-[11px] text-[#555555] dark:text-[#B5B5B5] mt-3">
        Tailored customer self-service portals, internal dashboards, and role-based operational tools.
      </div>
    </div>
  );
};

export default AppSoftwareAnimation;
