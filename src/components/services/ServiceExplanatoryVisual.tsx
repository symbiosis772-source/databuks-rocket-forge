import React, { useState } from "react";
import serviceWebsitesImg from "@/assets/services/service-websites.webp";
import serviceAppsImg from "@/assets/services/service-apps.webp";
import serviceAutoImg from "@/assets/services/service-automation.webp";
import serviceAiImg from "@/assets/services/service-ai.webp";
import { Paper } from "@/components/ui/paper";
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

interface ServiceExplanatoryVisualProps {
  slug: string;
}

export const ServiceExplanatoryVisual: React.FC<ServiceExplanatoryVisualProps> = ({ slug }) => {
  const [appState, setAppState] = useState<"portal" | "dashboard">("portal");

  const config: Record<
    string,
    { label: string; caption: string; image: string; alt: string; steps: string[] }
  > = {
    "website-development": {
      label: "Responsive Web Engineering",
      caption: "Clear navigation, responsive pages across desktop and mobile, and direct enquiry paths.",
      image: serviceWebsitesImg,
      alt: "Modern dual desktop and mobile responsive website design setup",
      steps: [
        "Clear offer & service overview",
        "Responsive desktop and mobile layouts",
        "Direct contact and WhatsApp actions",
      ],
    },
    "app-software-development": {
      label: appState === "portal" ? "Client Portal Architecture" : "Operations Dashboard System",
      caption: "Customer-facing portals and internal dashboards tailored to your team's daily tasks.",
      image: serviceAppsImg,
      alt: "Custom web application dashboard across monitor and tablet",
      steps: [
        "Role-based access & navigation",
        "Dedicated views for daily operations",
        "Consistent sync across web and mobile",
      ],
    },
    "business-automation": {
      label: "Connected Workflow Pipeline",
      caption: "Enquiries validated, routed to connected tools, and surfaced cleanly for team action.",
      image: serviceAutoImg,
      alt: "Multi-node business workflow automation diagram on widescreen workstation",
      steps: [
        "Trigger event captured reliably",
        "Deterministic field validation",
        "Automated team alerts & audit records",
      ],
    },
    "ai-agents": {
      label: "RAG & Agentic Architecture",
      caption: "Knowledge retrieval grounded in approved files with clear escalation to human staff.",
      image: serviceAiImg,
      alt: "AI document retrieval and grounded knowledge pipeline display",
      steps: [
        "Indexed against permitted business docs",
        "Clear source references on every answer",
        "Immediate human handover for edge cases",
      ],
    },
  };

  const current = config[slug] || config["website-development"];

  return (
    <Paper
      stock="graph"
      rules="graph"
      tape="top"
      tapeKind="washi-dots"
      tilt={0.25}
      seed={`svc-exp-${slug}`}
      className="p-4 sm:p-6 space-y-4 min-w-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-dashed border-pencil-mark">
        <span className="font-type text-xs uppercase tracking-wider text-pencil-text">
          {current.label}
        </span>
        <Badge tone="lemon" size="sm">Concept preview</Badge>
      </div>

      {slug === "app-software-development" && (
        <div className="flex flex-wrap gap-2">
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

      <Polaroid tape="top" tilt={false} className="w-full max-w-none p-2.5 pb-2" seed={`svc-pol-${slug}`}>
        <PolaroidImage className="aspect-[16/10]">
          <img src={current.image} alt={current.alt} loading="lazy" className="w-full h-full object-cover" />
        </PolaroidImage>
        <PolaroidCaption className="text-xs sm:text-sm pt-1.5 text-ink-soft">
          {current.caption}
        </PolaroidCaption>
      </Polaroid>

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
    </Paper>
  );
};

export default ServiceExplanatoryVisual;
