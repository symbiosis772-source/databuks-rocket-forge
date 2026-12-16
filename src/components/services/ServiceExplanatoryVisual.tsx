import React, { useState } from "react";
import { Paper } from "@/components/ui/paper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  WebsiteServiceIllustration,
  AppServiceIllustration,
  AutomationServiceIllustration,
  AiServiceIllustration,
} from "@/components/illustrations/ServiceIllustrations";

interface ServiceExplanatoryVisualProps {
  slug: string;
}

export const ServiceExplanatoryVisual: React.FC<ServiceExplanatoryVisualProps> = ({ slug }) => {
  const [appState, setAppState] = useState<"portal" | "dashboard">("portal");

  const config: Record<
    string,
    { label: string; caption: string; steps: string[]; render: () => React.ReactNode }
  > = {
    "website-development": {
      label: "Illustrative website structure",
      caption: "Clear navigation, responsive pages across desktop and mobile, and direct enquiry paths.",
      steps: [
        "Clear offer & service overview",
        "Responsive desktop and mobile layouts",
        "Direct contact and WhatsApp actions",
      ],
      render: () => <WebsiteServiceIllustration />,
    },
    "app-software-development": {
      label: "Illustrative application structure",
      caption: "Customer-facing portals and internal dashboards tailored to your team's daily tasks.",
      steps: [
        "Role-based access & navigation",
        "Dedicated views for daily operations",
        "Consistent sync across web and mobile",
      ],
      render: () => <AppServiceIllustration appViewMode={appState} />,
    },
    "business-automation": {
      label: "Illustrative workflow diagram",
      caption: "Enquiries validated, routed to connected tools, and surfaced cleanly for team action.",
      steps: [
        "Trigger event captured reliably",
        "Deterministic field validation",
        "Automated team alerts & audit records",
      ],
      render: () => <AutomationServiceIllustration />,
    },
    "ai-agents": {
      label: "Illustrative AI + handover architecture",
      caption: "Knowledge retrieval grounded in approved files with clear escalation to human staff.",
      steps: [
        "Indexed against permitted business docs",
        "Clear source references on every answer",
        "Immediate human handover for edge cases",
      ],
      render: () => <AiServiceIllustration />,
    },
  };

  const current = config[slug] || config["website-development"];

  return (
    <Paper
      stock="graph"
      rules="graph"
      tape="top"
      tapeKind="washi-dots"
      tilt={0.4}
      seed={`svc-exp-${slug}`}
      className="p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-dashed border-pencil-mark">
        <span className="font-type text-xs uppercase tracking-wider text-pencil-text">
          {current.label}
        </span>
        <Badge tone="lemon" size="sm">Concept preview</Badge>
      </div>

      {slug === "app-software-development" && (
        <div className="flex gap-2">
          <Button
            type="button"
            size="xs"
            variant={appState === "portal" ? "default" : "outline"}
            onClick={() => setAppState("portal")}
          >
            Customer Portal
          </Button>
          <Button
            type="button"
            size="xs"
            variant={appState === "dashboard" ? "default" : "outline"}
            onClick={() => setAppState("dashboard")}
          >
            Team Dashboard
          </Button>
        </div>
      )}

      <div>{current.render()}</div>

      <div className="space-y-2 pt-2 border-t border-dashed border-pencil-mark">
        <p className="text-sm text-ink-soft leading-relaxed">{current.caption}</p>
        <ul className="grid sm:grid-cols-3 gap-2 pt-1">
          {current.steps.map((s, i) => (
            <li key={s} className="flex items-start gap-1.5 text-xs text-ink font-medium">
              <Icon name="check" size={13} className="mt-0.5 shrink-0 text-ink-you" />
              <span>
                {i + 1}. {s}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Paper>
  );
};

export default ServiceExplanatoryVisual;
