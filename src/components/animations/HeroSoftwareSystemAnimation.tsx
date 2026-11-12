import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  RotateCcw,
  Play,
  Pause,
  Laptop,
  Smartphone,
  Bot,
  Workflow,
  CheckCircle2,
  ArrowRight,
  Database,
  Send,
  Sparkles,
} from "lucide-react";

export const HeroSoftwareSystemAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [key, setKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [activeStep, setActiveStep] = useState(prefersReducedMotion ? 6 : 1);

  // Cycle through animation steps (1 to 6) over 6 seconds if playing and not reduced motion
  useEffect(() => {
    if (prefersReducedMotion || !isPlaying) {
      setActiveStep(6);
      return;
    }

    setActiveStep(1);

    const t2 = setTimeout(() => setActiveStep(2), 1100);
    const t3 = setTimeout(() => setActiveStep(3), 2300);
    const t4 = setTimeout(() => setActiveStep(4), 3600);
    const t5 = setTimeout(() => setActiveStep(5), 4800);
    const t6 = setTimeout(() => setActiveStep(6), 6000);

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, [key, isPlaying, prefersReducedMotion]);

  const handleReplay = () => {
    setIsPlaying(true);
    setKey((prev) => prev + 1);
  };

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <div className="relative w-full rounded-2xl lg:rounded-3xl border border-[#DADADA] dark:border-[#303030] bg-[#FFFFFF] dark:bg-[#171717] p-4 sm:p-6 md:p-7 shadow-card overflow-hidden select-none">
      {/* Top Header Bar with Label & Controls */}
      <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-[#DADADA] dark:border-[#303030] gap-2 mb-4 sm:mb-6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#111111] dark:bg-[#F5F5F5] animate-pulse" />
          <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[#111111] dark:text-[#F5F5F5]">
            Illustrative workflow
          </span>
          <span className="hidden sm:inline text-xs text-[#888888] dark:text-[#666666]">
            • Integrated Studio System
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Pause / Play control */}
          <button
            type="button"
            onClick={handleTogglePlay}
            className="p-1.5 sm:px-2.5 sm:py-1 rounded-lg border border-[#DADADA] dark:border-[#303030] bg-[#FAFAFA] dark:bg-[#111111] text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5] text-xs font-mono inline-flex items-center gap-1 transition-colors focus-ring"
            aria-label={isPlaying ? "Pause hero animation" : "Play hero animation"}
            title={isPlaying ? "Pause animation" : "Play animation"}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Play</span>
              </>
            )}
          </button>

          {/* Replay button */}
          <button
            type="button"
            onClick={handleReplay}
            className="p-1.5 sm:px-2.5 sm:py-1 rounded-lg border border-[#DADADA] dark:border-[#303030] bg-[#FAFAFA] dark:bg-[#111111] text-[#555555] dark:text-[#B5B5B5] hover:text-[#111111] dark:hover:text-[#F5F5F5] text-xs font-mono inline-flex items-center gap-1 transition-colors focus-ring"
            aria-label="Replay animation"
            title="Replay sequence"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Replay</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Stage Container */}
      <div
        key={key}
        className="relative bg-[#FAFAFA] dark:bg-[#090909] rounded-xl p-3 sm:p-5 border border-[#DADADA] dark:border-[#303030] min-h-[360px] sm:min-h-[420px] flex flex-col justify-between overflow-hidden"
      >
        {/* Background Decorative Grid Lines */}
        <div
          className="absolute inset-0 bg-[radial-gradient(#DADADA_1px,transparent_1px)] dark:bg-[radial-gradient(#303030_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none"
          aria-hidden="true"
        />

        {/* TOP LAYER: Browser Panel (Website) & Compact Mobile Panel (App) */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-start">
          {/* 1. Browser Panel representing Website (Desktop 7 cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="md:col-span-8 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] shadow-sm overflow-hidden"
          >
            {/* Browser Chrome header */}
            <div className="h-7 bg-[#F1F1F1] dark:bg-[#111111] border-b border-[#DADADA] dark:border-[#303030] px-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#DADADA] dark:bg-[#303030]" />
                <span className="w-2 h-2 rounded-full bg-[#DADADA] dark:bg-[#303030]" />
                <span className="w-2 h-2 rounded-full bg-[#DADADA] dark:bg-[#303030]" />
                <div className="h-4 w-28 sm:w-36 rounded bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] ml-2 flex items-center px-1.5 text-[9px] font-mono text-[#555555] dark:text-[#B5B5B5] truncate">
                  databuks-client.org
                </div>
              </div>
              <span className="text-[9px] font-mono text-[#888888] dark:text-[#666666] flex items-center gap-1">
                <Laptop className="w-3 h-3" />
                <span>Web Platform</span>
              </span>
            </div>

            {/* Assembling Content Wireframe */}
            <div className="p-3 sm:p-4 space-y-2.5">
              {/* Header Navigation simulation */}
              <div className="flex items-center justify-between pb-2 border-b border-[#DADADA] dark:border-[#303030]">
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded bg-[#111111] dark:bg-[#F5F5F5]" />
                  <div className="h-2.5 w-16 bg-[#111111] dark:text-white dark:bg-[#F5F5F5] rounded" />
                </div>
                <div className="flex gap-2">
                  <div className="h-2 w-8 bg-[#DADADA] dark:bg-[#303030] rounded" />
                  <div className="h-2 w-8 bg-[#DADADA] dark:bg-[#303030] rounded" />
                </div>
              </div>

              {/* Hero block inside website */}
              <div className="space-y-1.5">
                <motion.div
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="h-3.5 w-3/4 rounded bg-[#111111] dark:bg-[#F5F5F5] origin-left"
                />
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="h-2 w-1/2 rounded bg-[#DADADA] dark:bg-[#303030]"
                />
              </div>

              {/* Sample Inbound Enquiry Trigger Card */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{
                  opacity: activeStep >= 3 ? 1 : 0.8,
                  borderColor: activeStep === 3 ? "currentColor" : undefined,
                }}
                className={`p-2 rounded-lg border transition-all ${
                  activeStep === 3
                    ? "bg-[#F1F1F1] dark:bg-[#111111] border-[#111111] dark:border-[#F5F5F5] shadow-xs"
                    : "bg-[#FAFAFA] dark:bg-[#111111] border-[#DADADA] dark:border-[#303030]"
                }`}
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-[#111111] dark:text-[#F5F5F5] flex items-center gap-1">
                    <Send className="w-2.5 h-2.5" />
                    <span>Inbound Visitor Enquiry</span>
                  </span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[9px] font-mono ${
                      activeStep >= 3
                        ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#111111]"
                        : "bg-[#EAEAEA] dark:bg-[#222222] text-[#666666]"
                    }`}
                  >
                    {activeStep >= 5 ? "Dispatched" : activeStep >= 3 ? "Transmitting..." : "Idle"}
                  </span>
                </div>
                <div className="text-[10px] text-[#555555] dark:text-[#B5B5B5] mt-0.5 truncate">
                  &ldquo;Need custom software integration for distributor inventory...&rdquo;
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* 2. Compact Mobile Panel representing Application (Desktop 4 cols) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: activeStep >= 2 ? 1 : 0.4, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="md:col-span-4 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border-2 border-[#DADADA] dark:border-[#303030] shadow-sm p-2.5 space-y-2"
          >
            {/* Mobile Header / Notch */}
            <div className="w-8 h-1 bg-[#DADADA] dark:bg-[#303030] rounded-full mx-auto" />
            <div className="flex items-center justify-between text-[10px] pb-1 border-b border-[#DADADA] dark:border-[#303030]">
              <span className="font-bold text-[#111111] dark:text-[#F5F5F5] flex items-center gap-1">
                <Smartphone className="w-3 h-3" />
                <span>Mobile App</span>
              </span>
              <span className="text-[9px] font-mono text-[#555555] dark:text-[#B5B5B5]">iOS / Android</span>
            </div>

            {/* Live Operational Card */}
            <div className="p-2 rounded-lg bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] space-y-1">
              <div className="text-[9px] uppercase tracking-wider font-mono text-[#888888] dark:text-[#666666]">
                Portal Status
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#111111] dark:text-[#F5F5F5]">
                <span>Warehouse Node</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111] dark:bg-[#F5F5F5]" />
              </div>
              <div className="h-1.5 w-full bg-[#EAEAEA] dark:bg-[#222222] rounded-full overflow-hidden">
                <motion.div
                  initial={prefersReducedMotion ? false : { width: "20%" }}
                  animate={{ width: activeStep >= 2 ? "100%" : "20%" }}
                  transition={{ duration: 1.2 }}
                  className="h-full bg-[#111111] dark:bg-[#F5F5F5]"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* MIDDLE CONNECTING WORKFLOW & AI LAYER */}
        <div className="relative z-10 py-3 sm:py-4">
          {/* Animated Connecting SVG Path */}
          <div className="hidden sm:block absolute inset-0 pointer-events-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M 120 10 C 120 30, 240 20, 320 35"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="text-[#DADADA] dark:text-[#303030]"
              />
              <path
                d="M 320 35 C 380 40, 480 30, 560 35"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="text-[#DADADA] dark:text-[#303030]"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* 3. Automation Workflow Node */}
            <motion.div
              animate={{
                scale: activeStep === 3 || activeStep === 5 ? 1.02 : 1,
                borderColor:
                  activeStep >= 3
                    ? "currentColor"
                    : undefined,
              }}
              transition={{ duration: 0.3 }}
              className={`p-3 rounded-xl border transition-all ${
                activeStep >= 5
                  ? "bg-[#FFFFFF] dark:bg-[#171717] border-[#111111] dark:border-[#F5F5F5] shadow-sm"
                  : activeStep >= 3
                  ? "bg-[#FFFFFF] dark:bg-[#171717] border-[#111111] dark:border-[#F5F5F5]"
                  : "bg-[#FFFFFF] dark:bg-[#171717] border-[#DADADA] dark:border-[#303030]"
              }`}
            >
              <div className="flex items-center justify-between pb-1.5 border-b border-[#DADADA] dark:border-[#303030]">
                <div className="flex items-center gap-1.5">
                  <Workflow className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5]" />
                  <span className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                    Connected Automation
                  </span>
                </div>
                <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-[#FAFAFA] dark:bg-[#111111] text-[#555555] dark:text-[#B5B5B5] border border-[#DADADA] dark:border-[#303030]">
                  Pipeline
                </span>
              </div>
              <div className="space-y-1 pt-1.5 text-[11px]">
                <div className="flex items-center justify-between text-[#555555] dark:text-[#B5B5B5]">
                  <span>1. Schema validation</span>
                  <span className={activeStep >= 3 ? "text-[#111111] dark:text-[#F5F5F5] font-bold" : "opacity-40"}>
                    {activeStep >= 3 ? "✓ Validated" : "Waiting"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#555555] dark:text-[#B5B5B5]">
                  <span>2. CRM database sync</span>
                  <span className={activeStep >= 4 ? "text-[#111111] dark:text-[#F5F5F5] font-bold" : "opacity-40"}>
                    {activeStep >= 4 ? "✓ Synced" : "Pending"}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 4. AI & Knowledge Node */}
            <motion.div
              animate={{
                scale: activeStep === 4 ? 1.02 : 1,
                borderColor: activeStep === 4 ? "currentColor" : undefined,
              }}
              transition={{ duration: 0.3 }}
              className={`p-3 rounded-xl border transition-all ${
                activeStep === 4
                  ? "bg-[#F1F1F1] dark:bg-[#111111] border-[#111111] dark:border-[#F5F5F5] shadow-md"
                  : activeStep >= 4
                  ? "bg-[#FFFFFF] dark:bg-[#171717] border-[#DADADA] dark:border-[#303030]"
                  : "bg-[#FFFFFF] dark:bg-[#171717] border-[#DADADA] dark:border-[#303030]"
              }`}
            >
              <div className="flex items-center justify-between pb-1.5 border-b border-[#DADADA] dark:border-[#303030]">
                <div className="flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-[#111111] dark:text-[#F5F5F5]" />
                  <span className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                    AI Knowledge & RAG Node
                  </span>
                </div>
                <span
                  className={`text-[9px] font-mono uppercase px-1.5 py-0.2 rounded ${
                    activeStep === 4
                      ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#111111]"
                      : "bg-[#FAFAFA] dark:bg-[#111111] text-[#555555] dark:text-[#B5B5B5] border border-[#DADADA] dark:border-[#303030]"
                  }`}
                >
                  {activeStep === 4 ? "Inferencing" : activeStep > 4 ? "Indexed" : "Standby"}
                </span>
              </div>
              <div className="space-y-1 pt-1.5 text-[11px] text-[#555555] dark:text-[#B5B5B5]">
                <div className="flex items-center justify-between">
                  <span>Context retrieval</span>
                  <span className={activeStep >= 4 ? "text-[#111111] dark:text-[#F5F5F5] font-bold" : "opacity-40"}>
                    {activeStep >= 4 ? "Semantic match (98%)" : "Idle"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Grounding citation</span>
                  <span className={activeStep >= 4 ? "text-[#111111] dark:text-[#F5F5F5] font-bold" : "opacity-40"}>
                    {activeStep >= 4 ? "Product Spec v2.1" : "None"}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM LAYER: Team Handover & Final Settled State */}
        <motion.div
          animate={{
            opacity: activeStep >= 5 ? 1 : 0.4,
            y: activeStep >= 5 ? 0 : 5,
          }}
          transition={{ duration: 0.5 }}
          className="relative z-10 p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#171717] border border-[#DADADA] dark:border-[#303030] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                activeStep >= 5
                  ? "bg-[#111111] text-white dark:bg-[#F5F5F5] dark:text-[#111111]"
                  : "bg-[#FAFAFA] dark:bg-[#111111] border border-[#DADADA] dark:border-[#303030] text-[#888888]"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5]">
                {activeStep >= 5
                  ? "Handover Dispatched to Team WhatsApp & Dashboard"
                  : "Awaiting Workflow Triggers..."}
              </div>
              <div className="text-[10px] text-[#555555] dark:text-[#B5B5B5]">
                {activeStep >= 5
                  ? "Context pre-filled • Zero manual copy-paste required"
                  : "Connecting your business front-end to back-office systems"}
              </div>
            </div>
          </div>

          <div className="text-[10px] font-mono text-[#888888] dark:text-[#666666] self-start sm:self-center">
            {activeStep >= 6 ? "Settled • Ready for review" : `Sequence Step ${activeStep}/6`}
          </div>
        </motion.div>
      </div>

      {/* Accessible Screen Reader Status Announcement */}
      <div className="sr-only" aria-live="polite">
        {activeStep === 1 && "Browser interface is assembling."}
        {activeStep === 2 && "Mobile application interface appears."}
        {activeStep === 3 && "Sample enquiry travels into connected automation workflow."}
        {activeStep === 4 && "AI assistant node highlights and retrieves relevant documentation."}
        {activeStep === 5 && "Handover completed to WhatsApp and CRM."}
        {activeStep === 6 && "Illustrative software system workflow is settled."}
      </div>
    </div>
  );
};

export default HeroSoftwareSystemAnimation;
