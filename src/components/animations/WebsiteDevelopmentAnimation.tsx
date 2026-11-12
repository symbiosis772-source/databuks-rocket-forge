import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Laptop, Smartphone, Globe, ArrowRight, RotateCcw, Check } from "lucide-react";

export const WebsiteDevelopmentAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);

  return (
    <div className="rounded-2xl border border-[#DADADA] dark:border-[#303030] bg-[#FFFFFF] dark:bg-[#171717] p-4 sm:p-6 shadow-card transition-colors duration-200">
      {/* Header with Title and Status */}
      <div className="flex items-center justify-between pb-3 border-b border-[#DADADA] dark:border-[#303030] gap-2 mb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#555555] dark:text-[#B5B5B5] block">
            Architectural Animation
          </span>
          <h3 className="text-base sm:text-lg font-bold text-[#111111] dark:text-[#F5F5F5]">
            Wireframe to Responsive Production Layout
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setCycle((c) => c + 1)}
          className="p-1.5 rounded-lg border border-[#DADADA] dark:border-[#303030] text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5] text-xs font-mono inline-flex items-center gap-1 focus-ring"
          title="Replay transformation"
          aria-label="Replay transformation"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Replay</span>
        </button>
      </div>

      {/* Main Animated Stage */}
      <div
        key={cycle}
        className="relative bg-[#FAFAFA] dark:bg-[#090909] rounded-xl p-4 sm:p-5 border border-[#DADADA] dark:border-[#303030] overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Desktop Browser Viewport (8 Cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] shadow-sm overflow-hidden"
          >
            {/* Browser Chrome */}
            <div className="h-7 bg-[#F1F1F1] dark:bg-[#111111] border-b border-[#DADADA] dark:border-[#303030] px-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#DADADA] dark:bg-[#303030]" />
                <span className="w-2 h-2 rounded-full bg-[#DADADA] dark:bg-[#303030]" />
                <span className="w-2 h-2 rounded-full bg-[#DADADA] dark:bg-[#303030]" />
                <span className="text-[10px] font-mono ml-2 text-[#555555] dark:text-[#B5B5B5]">
                  https://yourcompany.com
                </span>
              </div>
              <span className="text-[9px] font-mono text-[#888888]">1440px Viewport</span>
            </div>

            {/* Assembling Web Content */}
            <div className="p-4 space-y-3">
              {/* Top Navigation */}
              <div className="flex items-center justify-between pb-2 border-b border-[#DADADA] dark:border-[#303030]">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-[#111111] dark:bg-[#F5F5F5]" />
                  <span className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">Apex Studio</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#555555] dark:text-[#B5B5B5]">
                  <span>Products</span>
                  <span>Solutions</span>
                  <span className="px-2 py-0.5 rounded bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#090909] text-[10px] font-semibold">
                    Enquire
                  </span>
                </div>
              </div>

              {/* Wireframe to Structured Layout transition */}
              <div className="space-y-1.5">
                <motion.div
                  initial={prefersReducedMotion ? false : { width: "40%", opacity: 0.5 }}
                  animate={{ width: "85%", opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  className="h-4 rounded bg-[#111111] dark:bg-[#F5F5F5]"
                />
                <motion.div
                  initial={prefersReducedMotion ? false : { width: "30%", opacity: 0.3 }}
                  animate={{ width: "60%", opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="h-2.5 rounded bg-[#DADADA] dark:bg-[#303030]"
                />
              </div>

              {/* Grid Cards Assembly */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[
                  { title: "Precision Components", sub: "Class 150-900" },
                  { title: "Custom Spec", sub: "Engineered Alloy" },
                  { title: "Dispatch", sub: "Global Shipping" },
                ].map((card, i) => (
                  <motion.div
                    key={i}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.15, duration: 0.4 }}
                    className="p-2 rounded-lg bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] space-y-1"
                  >
                    <div className="text-[10px] font-bold text-[#111111] dark:text-[#F5F5F5] truncate">
                      {card.title}
                    </div>
                    <div className="text-[9px] text-[#555555] dark:text-[#B5B5B5]">
                      {card.sub}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Synchronized Mobile Viewport (4 Cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="lg:col-span-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#171717] border-2 border-[#DADADA] dark:border-[#303030] p-3 shadow-card max-w-[220px] mx-auto lg:mx-0"
          >
            <div className="w-10 h-1 bg-[#DADADA] dark:bg-[#303030] rounded-full mx-auto mb-2" />
            <div className="flex items-center justify-between pb-1.5 border-b border-[#DADADA] dark:border-[#303030] text-[10px]">
              <span className="font-bold text-[#111111] dark:text-[#F5F5F5]">Apex Studio</span>
              <span className="text-[9px] font-mono text-[#555555]">390px Mobile</span>
            </div>
            <div className="space-y-2 pt-2">
              <div className="h-3 w-3/4 rounded bg-[#111111] dark:bg-[#F5F5F5]" />
              <div className="h-2 w-1/2 rounded bg-[#DADADA] dark:bg-[#303030]" />
              <div className="p-2 rounded bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] text-[9px] font-semibold text-[#111111] dark:text-[#F5F5F5] flex items-center justify-between">
                <span>Instant Mobile Quote</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="text-[11px] text-[#555555] dark:text-[#B5B5B5] mt-3 flex items-center gap-1.5">
        <Check className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5]" />
        <span>Semantic, accessible, mobile-first design built with Tailwind CSS & Next-gen tooling.</span>
      </div>
    </div>
  );
};

export default WebsiteDevelopmentAnimation;
