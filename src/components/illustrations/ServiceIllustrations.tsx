import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Globe, Layers, Workflow, Bot, CheckCircle2, ArrowRight, FileText, Database } from "lucide-react";
import { MOTION_EASE, useArtworkPlayback } from "@/components/motion/MotionPrimitives";

interface IllustrationProps {
  compact?: boolean;
  appViewMode?: "portal" | "dashboard";
}

export const WebsiteServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`relative w-full rounded-2xl bg-gradient-to-br from-[#FAFAFC] via-[#EFF6FF] to-[#EEF2FF] border border-[#E4E4E7] overflow-hidden flex items-center justify-center ${
        compact ? "h-44 p-4" : "p-6 sm:p-10 aspect-[5/4]"
      }`}
      aria-hidden="true"
    >
      {/* Browser Mockup Frame */}
      <div className="relative w-full max-w-[380px] rounded-2xl bg-white border border-[#E4E4E7] shadow-card p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between pb-2.5 border-b border-[#E4E4E7]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
            <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
          </div>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB]">
            Responsive UI
          </span>
        </div>

        <div className="grid grid-cols-12 gap-3 items-center">
          <div className="col-span-7 space-y-2">
            <div className="h-2.5 w-4/5 rounded-full bg-[#0F172A]" />
            <div className="h-2 w-full rounded-full bg-[#CBD5E1]" />
            <div className="pt-1">
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2563EB] text-white text-[10px] font-semibold">
                <Globe className="w-3 h-3" />
                <span>Enquire</span>
              </div>
            </div>
          </div>
          <div className="col-span-5 h-20 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB]/15 border border-[#2563EB]/30" />
          </div>
        </div>
      </div>

      {/* Floating Companion Mobile Frame */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: MOTION_EASE }}
        className={`absolute right-3 sm:right-6 bottom-3 rounded-2xl bg-white/95 backdrop-blur-md border border-[#DBEAFE] shadow-elevated ${
          compact ? "w-16 h-24 p-2" : "w-24 h-32 p-3"
        } flex flex-col justify-between`}
      >
        <div className="w-6 h-1 rounded-full bg-[#CBD5E1] mx-auto" />
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded bg-[#EFF6FF]" />
          <div className="h-1.5 w-3/4 rounded bg-[#CBD5E1]" />
        </div>
        <div className="h-3.5 w-full rounded-md bg-[#2563EB]" />
      </motion.div>
    </div>
  );
};

export const AppServiceIllustration: React.FC<IllustrationProps> = ({
  compact = false,
  appViewMode = "portal",
}) => {
  return (
    <div
      className={`relative w-full rounded-2xl bg-gradient-to-br from-[#FAFAFC] via-[#EFF6FF] to-[#EEF2FF] border border-[#E4E4E7] overflow-hidden flex items-center justify-center ${
        compact ? "h-44 p-4" : "p-6 sm:p-10 aspect-[5/4]"
      }`}
      aria-hidden="true"
    >
      <div className="w-full max-w-[390px] grid grid-cols-12 gap-3">
        {/* Sidebar */}
        <div className="col-span-4 rounded-2xl bg-white border border-[#E4E4E7] p-3.5 shadow-subtle flex flex-col justify-between space-y-4">
          <div className="w-7 h-7 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center">
            <Layers className="w-3.5 h-3.5" />
          </div>
          <div className="space-y-2">
            <div
              className={`h-2 rounded-full transition-all duration-200 ${
                appViewMode === "portal" ? "w-full bg-[#2563EB]" : "w-4/5 bg-[#CBD5E1]"
              }`}
            />
            <div
              className={`h-2 rounded-full transition-all duration-200 ${
                appViewMode === "dashboard" ? "w-full bg-[#2563EB]" : "w-3/4 bg-[#CBD5E1]"
              }`}
            />
            <div className="h-2 w-2/3 rounded-full bg-[#E2E8F0]" />
          </div>
        </div>

        {/* Workspace Panels */}
        <div className="col-span-8 space-y-3">
          <div className="rounded-2xl bg-white border border-[#E4E4E7] p-3.5 shadow-subtle flex items-center justify-between">
            <div className="space-y-1.5 flex-1">
              <div className="h-2.5 w-2/3 rounded-full bg-[#0F172A]" />
              <div className="h-2 w-1/2 rounded-full bg-[#CBD5E1]" />
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[10px] font-bold">
              {appViewMode === "portal" ? "Portal" : "Ops"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div
              className={`rounded-2xl bg-white border p-3.5 shadow-subtle space-y-2 transition-colors ${
                appViewMode === "dashboard" ? "border-[#2563EB]" : "border-[#E4E4E7]"
              }`}
            >
              <div className="text-[10px] font-semibold text-[#475569]">Orders Synced</div>
              <div className="h-2 w-3/4 rounded-full bg-[#2563EB]" />
            </div>
            <div className="rounded-2xl bg-white border border-[#E4E4E7] p-3.5 shadow-subtle space-y-2">
              <div className="text-[10px] font-semibold text-[#475569]">Role Access</div>
              <div className="h-2 w-2/3 rounded-full bg-[#CBD5E1]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AutomationServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  const { containerRef, step, prefersReducedMotion } = useArtworkPlayback(3, 500);
  const nodes = ["Trigger", "Validate", "Sync CRM"];

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-2xl bg-gradient-to-br from-[#FAFAFC] via-[#EFF6FF] to-[#EEF2FF] border border-[#E4E4E7] overflow-hidden flex items-center justify-center ${
        compact ? "h-44 p-4" : "p-6 sm:p-10 aspect-[5/4]"
      }`}
      aria-hidden="true"
    >
      <div className="w-full max-w-[400px] flex flex-col sm:flex-row items-center justify-between gap-2.5">
        {nodes.map((label, idx) => {
          const active = step >= idx + 1 || prefersReducedMotion;
          return (
            <React.Fragment key={label}>
              <div
                className={`w-full sm:w-28 p-3.5 rounded-2xl border bg-white shadow-subtle flex flex-col items-center gap-2 transition-all duration-300 ${
                  active ? "border-[#2563EB]" : "border-[#E4E4E7]"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    active ? "bg-[#2563EB] text-white" : "bg-[#EFF6FF] text-[#2563EB]"
                  }`}
                >
                  {idx === 2 ? <CheckCircle2 className="w-4 h-4" /> : <Workflow className="w-4 h-4" />}
                </div>
                <span className="text-xs font-bold text-[#0F172A]">{label}</span>
              </div>
              {idx < 2 && (
                <ArrowRight className="w-4 h-4 text-[#2563EB] shrink-0 rotate-90 sm:rotate-0" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export const AiServiceIllustration: React.FC<IllustrationProps> = ({ compact = false }) => {
  return (
    <div
      className={`relative w-full rounded-2xl bg-gradient-to-br from-[#FAFAFC] via-[#EFF6FF] to-[#EEF2FF] border border-[#E4E4E7] overflow-hidden flex items-center justify-center ${
        compact ? "h-44 p-4" : "p-6 sm:p-10 aspect-[5/4]"
      }`}
      aria-hidden="true"
    >
      <div className="w-full max-w-[390px] flex items-center gap-3.5">
        <div className="flex-1 p-4 rounded-2xl bg-white border border-[#E4E4E7] shadow-subtle space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2563EB]">
            <Database className="w-3.5 h-3.5" />
            <span>Approved Docs</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded-full bg-[#E2E8F0]" />
            <div className="h-2 w-4/5 rounded-full bg-[#DBEAFE]" />
          </div>
        </div>

        <ArrowRight className="w-4 h-4 text-[#2563EB] shrink-0" />

        <div className="flex-1 p-4 rounded-2xl bg-white border border-[#DBEAFE] shadow-card space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0F172A]">
            <Bot className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Cited Answer</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded-full bg-[#2563EB]/25" />
            <div className="flex items-center gap-1 text-[10px] font-medium text-[#475569]">
              <FileText className="w-3 h-3 text-[#2563EB]" />
              <span>With Handover</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
