import React from "react";
import { Paper } from "@/components/ui/paper";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { SolutionStep } from "@/data/aiSolutionsData";

export const RagDiagram: React.FC = () => {
  const steps = [
    { label: "Question", detail: "Team or customer prompt" },
    { label: "Permitted Docs", detail: "Authorized files only" },
    { label: "Cited Answer", detail: "Passages with references" },
  ];
  return (
    <Paper stock="paper" tilt={false} seed="arch-rag" className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-script text-xl font-bold text-ink">RAG Pipeline</span>
        <Badge tone="sky" size="sm">Sources cited</Badge>
      </div>
      <div className="grid sm:grid-cols-3 gap-2.5">
        {steps.map((s, idx) => (
          <div key={s.label} className="p-2.5 border border-dashed border-pencil-mark rounded-sm bg-slip">
            <span className="font-type text-[10px] text-pencil-text">Step 0{idx + 1}</span>
            <p className="font-bold text-sm text-ink">{s.label}</p>
            <p className="text-xs text-ink-soft">{s.detail}</p>
          </div>
        ))}
      </div>
    </Paper>
  );
};

export const AgentDiagram: React.FC = () => {
  const steps = [
    { label: "Enquiry / Request", detail: "Structured intake" },
    { label: "Scoped Tools", detail: "CRM or calendar check" },
    { label: "Human Handover", detail: "Staff approval / takeover" },
  ];
  return (
    <Paper stock="card" tilt={false} seed="arch-agent" className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-script text-xl font-bold text-ink">AI Agent Loop</span>
        <Badge tone="bubblegum" size="sm">Guardrailed</Badge>
      </div>
      <div className="grid sm:grid-cols-3 gap-2.5">
        {steps.map((s, idx) => (
          <div key={s.label} className="p-2.5 border border-dashed border-pencil-mark rounded-sm bg-slip">
            <span className="font-type text-[10px] text-pencil-text">Step 0{idx + 1}</span>
            <p className="font-bold text-sm text-ink">{s.label}</p>
            <p className="text-xs text-ink-soft">{s.detail}</p>
          </div>
        ))}
      </div>
    </Paper>
  );
};

export const AutomationDiagram: React.FC = () => {
  const steps = [
    { label: "Trigger Event", detail: "Form, upload, or schedule" },
    { label: "Validation", detail: "Deterministic field check" },
    { label: "Workspace Sync", detail: "Sheets, CRM & WhatsApp" },
  ];
  return (
    <Paper stock="graph" rules="graph" tilt={false} seed="arch-auto" className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-script text-xl font-bold text-ink">Workflow Bridge</span>
        <Badge tone="grass" size="sm">Reliable</Badge>
      </div>
      <div className="grid sm:grid-cols-3 gap-2.5">
        {steps.map((s, idx) => (
          <div key={s.label} className="p-2.5 border border-dashed border-pencil-mark rounded-sm bg-slip">
            <span className="font-type text-[10px] text-pencil-text">Step 0{idx + 1}</span>
            <p className="font-bold text-sm text-ink">{s.label}</p>
            <p className="text-xs text-ink-soft">{s.detail}</p>
          </div>
        ))}
      </div>
    </Paper>
  );
};

export const MiniSolutionFlow: React.FC<{ steps: SolutionStep[] }> = ({ steps }) => (
  <div className="flex flex-wrap items-center gap-1.5 text-xs">
    {steps.map((step, i) => (
      <React.Fragment key={step.name}>
        <span className="px-2 py-0.5 rounded-sm bg-slip border border-pencil-mark/60 text-ink font-medium">
          {step.name}
        </span>
        {i < steps.length - 1 && <Icon name="arrow-right" size={12} className="text-pencil-text shrink-0" />}
      </React.Fragment>
    ))}
  </div>
);
