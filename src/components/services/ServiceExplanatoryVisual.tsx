import React, { useState } from "react";
import { Paper } from "@/components/ui/paper";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Underline } from "@/components/ui/underline";
import { Doodle } from "@/components/ui/doodle";
import { Sticker } from "@/components/ui/sticker";

interface ServiceExplanatoryVisualProps {
  slug: string;
}

export const ServiceExplanatoryVisual: React.FC<ServiceExplanatoryVisualProps> = ({ slug }) => {
  const [appState, setAppState] = useState<"portal" | "dashboard">("portal");

  const renderHandDrawnIllustration = () => {
    switch (slug) {
      case "website-development":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_8rem] gap-3 items-end">
            <Paper stock="paper" tilt={-0.3} seed="svc-sketch-web-dt" className="p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-dashed border-pencil-mark pb-2">
                <span className="font-type text-[11px] text-pencil-text">desktop frame</span>
                <Sticker name="cursor-click" size={32} rotate={8} />
              </div>
              <div className="space-y-1.5">
                <p className="font-script text-xl font-bold text-ink">
                  <Underline tone="blue">Clear Headline &amp; Offer</Underline>
                </p>
                <p className="text-xs text-ink-soft">Service breakdown, portfolio &amp; trust signals</p>
              </div>
              <div className="flex gap-2 pt-1">
                <Badge tone="marker" size="sm">Enquire CTA</Badge>
                <Badge variant="outline" size="sm">WhatsApp</Badge>
              </div>
            </Paper>
            <Paper stock="card" tilt={1.0} seed="svc-sketch-web-mob" className="p-3 space-y-2 max-w-[9.5rem]">
              <div className="text-[10px] font-type text-center text-pencil-text border-b border-dashed border-pencil-mark pb-1">mobile</div>
              <p className="font-script text-base font-bold text-ink leading-none">Your Brand</p>
              <p className="text-[11px] text-ink-soft">Clean responsive flow</p>
              <div className="px-2 py-1 rounded-sm bg-hi/70 border border-ink/40 text-center text-[10px] font-bold">
                Discuss Project
              </div>
            </Paper>
          </div>
        );

      case "app-software-development":
        return (
          <div className="space-y-3">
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
            <Paper stock="paper" tilt={0.2} seed="svc-sketch-app" className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-script text-xl font-bold text-ink">
                  {appState === "portal" ? "Customer Order Portal" : "Operations Admin Desk"}
                </span>
                <Badge tone="sky" size="sm">{appState === "portal" ? "Role: Client" : "Role: Team"}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <IndexCard tilt={false} className="min-h-0 p-3">
                  <IndexCardHeader className="h-6">
                    <IndexCardTitle className="text-xs font-type uppercase text-pencil-text">
                      {appState === "portal" ? "Active Orders" : "Quotes Issued"}
                    </IndexCardTitle>
                  </IndexCardHeader>
                  <IndexCardContent className="ll-num font-script text-3xl font-bold text-ink-you">24</IndexCardContent>
                </IndexCard>
                <IndexCard tilt={false} className="min-h-0 p-3">
                  <IndexCardHeader className="h-6">
                    <IndexCardTitle className="text-xs font-type uppercase text-pencil-text">
                      {appState === "portal" ? "Invoices" : "Pending Review"}
                    </IndexCardTitle>
                  </IndexCardHeader>
                  <IndexCardContent className="ll-num font-script text-3xl font-bold text-ink">03</IndexCardContent>
                </IndexCard>
              </div>
            </Paper>
          </div>
        );

      case "business-automation":
        return (
          <div className="grid sm:grid-cols-3 gap-3 items-center">
            <IndexCard tilt={false} seed="ill-auto-1" className="min-h-0 p-3">
              <IndexCardHeader className="h-6">
                <IndexCardTitle className="text-base">01 Trigger</IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent className="text-xs leading-snug text-ink-soft">Form or WhatsApp entry</IndexCardContent>
            </IndexCard>
            <IndexCard tilt={false} flag="tomato" seed="ill-auto-2" className="min-h-0 p-3">
              <IndexCardHeader className="h-6">
                <IndexCardTitle className="text-base">02 Route</IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent className="text-xs leading-snug text-ink-soft">Validate &amp; sync CRM</IndexCardContent>
            </IndexCard>
            <IndexCard tilt={false} flag="grass" seed="ill-auto-3" className="min-h-0 p-3">
              <IndexCardHeader className="h-6">
                <IndexCardTitle className="text-base">03 Notify</IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent className="text-xs leading-snug text-ink-soft">Alert team owner</IndexCardContent>
            </IndexCard>
          </div>
        );

      default:
        return (
          <StickyNote color="yellow" fastener="pin" seed="svc-sketch-ai" className="w-full min-h-0 pt-6">
            <div className="flex items-center justify-between gap-2">
              <StickyNoteTitle className="text-xl">
                <Underline tone="blue">Knowledge → Cited Answer</Underline>
              </StickyNoteTitle>
              <Doodle name="light-bulb" size={34} accent="tangerine" />
            </div>
            <StickyNoteContent className="text-sm leading-relaxed space-y-1.5 pt-2 font-hand">
              <div className="flex items-center gap-2">
                <Icon name="file-text" size={14} />
                <span>Searches permitted company files safely</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="user" size={14} />
                <span>Hands over edge cases directly to your team</span>
              </div>
            </StickyNoteContent>
          </StickyNote>
        );
    }
  };

  const meta: Record<string, { label: string; caption: string; steps: string[] }> = {
    "website-development": {
      label: "Illustrative website sketch",
      caption: "Clear navigation, responsive pages across desktop and mobile, and direct enquiry paths.",
      steps: ["Clear service overview", "Desktop & mobile layouts", "Direct WhatsApp & form CTA"],
    },
    "app-software-development": {
      label: "Illustrative application structure",
      caption: "Customer-facing portals and internal dashboards tailored to your team's daily tasks.",
      steps: ["Role-based navigation", "Dedicated operational views", "Live sync across teams"],
    },
    "business-automation": {
      label: "Illustrative workflow sketch",
      caption: "Enquiries validated, routed to connected tools, and surfaced cleanly for team action.",
      steps: ["Reliable event triggers", "Deterministic validation", "Clean team notifications"],
    },
    "ai-agents": {
      label: "Illustrative AI + handover sketch",
      caption: "Knowledge retrieval grounded in approved files with clear escalation to human staff.",
      steps: ["Approved docs indexed", "Source links cited", "Instant staff handover"],
    },
  };

  const current = meta[slug] || meta["website-development"];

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

      <div>{renderHandDrawnIllustration()}</div>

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
