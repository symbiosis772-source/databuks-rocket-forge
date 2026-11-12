import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mic, PhoneCall, CheckCircle2, RotateCcw, Volume2 } from "lucide-react";

export const VoiceAgentProductAnimation: React.FC = () => {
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

  // Waveform bars heights for live speech visualization
  const waveformBars = [14, 28, 45, 20, 50, 32, 16, 42, 60, 35, 18, 48, 22, 10];

  return (
    <div className="rounded-2xl border border-[#DADADA] dark:border-[#303030] bg-[#FFFFFF] dark:bg-[#171717] p-5 sm:p-7 shadow-card space-y-4 transition-colors duration-200">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#DADADA] dark:border-[#303030]">
        <div className="flex items-center gap-2">
          <Mic className="w-4 h-4 text-[#111111] dark:text-[#F5F5F5]" />
          <span className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
            Customizable Voice Agent Interface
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
            title="Replay conversation"
            aria-label="Replay conversation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Animated Canvas */}
      <div
        key={cycle}
        className="relative bg-[#FAFAFA] dark:bg-[#090909] rounded-xl p-4 sm:p-5 border border-[#DADADA] dark:border-[#303030] space-y-4"
      >
        {/* Animated Audio Waveform */}
        <div className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] flex flex-col items-center justify-center space-y-2.5">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#555555] dark:text-[#B5B5B5]">
            <Volume2 className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5]" />
            <span>
              {step < 4 ? "Live Audio Stream (Sampling at 24kHz)" : "Call Settled • Summary Generated"}
            </span>
          </div>

          {/* Waveform Bars */}
          <div className="flex items-center justify-center gap-1.5 h-12 w-full max-w-xs">
            {waveformBars.map((height, idx) => (
              <motion.div
                key={idx}
                animate={
                  step < 4 && !prefersReducedMotion
                    ? {
                        height: [10, height, 12],
                        opacity: [0.4, 1, 0.5],
                      }
                    : { height: 12, opacity: 0.3 }
                }
                transition={{
                  repeat: step < 4 ? Infinity : 0,
                  repeatType: "reverse",
                  duration: 0.45 + (idx % 4) * 0.12,
                  delay: (idx * 0.04),
                }}
                className="w-1.5 rounded-full bg-[#111111] dark:bg-[#F5F5F5]"
                style={{ height: prefersReducedMotion ? 12 : undefined }}
              />
            ))}
          </div>
        </div>

        {/* Live Conversation Transcript Simulation */}
        <div className="space-y-2">
          {/* User utterance */}
          <motion.div
            animate={{ opacity: step >= 1 ? 1 : 0.4 }}
            className="p-2.5 rounded-lg bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] text-xs space-y-1"
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-[#555555] dark:text-[#B5B5B5]">
              <span>Customer Voice Input</span>
              <span>00:03</span>
            </div>
            <p className="text-[#111111] dark:text-[#F5F5F5]">
              &ldquo;Hello, I'd like to check dispatch status for our Nagpur pipeline order.&rdquo;
            </p>
          </motion.div>

          {/* Voice Agent reply */}
          <motion.div
            animate={{
              opacity: step >= 2 ? 1 : 0.3,
              y: step >= 2 ? 0 : 3,
            }}
            className="p-2.5 rounded-lg bg-[#F1F1F1] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] text-xs space-y-1"
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-[#555555] dark:text-[#B5B5B5]">
              <span>Voice Agent Speech (Neural TTS)</span>
              <span>00:07</span>
            </div>
            <p className="text-[#111111] dark:text-[#F5F5F5]">
              &ldquo;I found Order #8104. It cleared inspection this morning and is loaded for transit tomorrow at 9 AM.&rdquo;
            </p>
          </motion.div>

          {/* Settled State Confirmation */}
          <motion.div
            animate={{
              opacity: step >= 4 ? 1 : 0.3,
              scale: step >= 4 ? 1 : 0.98,
            }}
            className="p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#111111] dark:border-[#F5F5F5] flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#111111] dark:text-[#F5F5F5]" />
              <span className="font-bold text-[#111111] dark:text-[#F5F5F5]">
                Call Completed • Audio & Transcript Logged
              </span>
            </div>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909]">
              Settled
            </span>
          </motion.div>
        </div>
      </div>

      <p className="text-xs text-[#555555] dark:text-[#B5B5B5] text-center">
        Concept preview: Natural voice interaction configured around your business FAQs, orders, and appointment schedules.
      </p>
    </div>
  );
};

export default VoiceAgentProductAnimation;
