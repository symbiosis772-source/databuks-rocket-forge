import React from "react";
import { Paper } from "@/components/ui/paper";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Underline } from "@/components/ui/underline";

export const WebsiteServiceIllustration: React.FC = () => (
  <div className="grid grid-cols-[1fr_7.5rem] gap-3 items-end">
    <Paper stock="paper" tilt={-0.4} seed="svc-ill-web-dt" className="p-4 space-y-3">
      <div className="flex items-center justify-between border-b border-dashed border-pencil-mark pb-2">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-hi inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-green inline-block" />
        </div>
        <span className="font-type text-[11px] text-pencil-text">desktop view</span>
      </div>
      <div className="space-y-1.5">
        <div className="h-3 w-3/4 rounded-sm bg-ink/85" />
        <div className="h-2 w-1/2 rounded-sm bg-pencil-mark/60" />
      </div>
      <div className="flex gap-2 pt-1">
        <Badge tone="marker" size="sm">Primary CTA</Badge>
        <Badge variant="outline" size="sm">Services</Badge>
      </div>
    </Paper>
    <Paper stock="card" tilt={1.2} seed="svc-ill-web-mob" className="p-3 space-y-2">
      <div className="text-[10px] font-type text-center text-pencil-text border-b border-dashed border-pencil-mark pb-1">mobile</div>
      <div className="h-2.5 w-full rounded-sm bg-ink/80" />
      <div className="h-2 w-4/5 rounded-sm bg-pencil-mark/60" />
      <div className="h-6 rounded-sm bg-hi/60 border border-ink/30 flex items-center justify-center text-[10px] font-bold">
        Enquire
      </div>
    </Paper>
  </div>
);

export const AppServiceIllustration: React.FC<{ appViewMode?: "portal" | "dashboard" }> = ({
  appViewMode = "portal",
}) => (
  <Paper stock="graph" rules="graph" tilt={0.3} seed="svc-ill-app" className="p-4 space-y-3">
    <div className="flex items-center justify-between">
      <span className="font-script text-xl font-bold text-ink">
        {appViewMode === "portal" ? "Client Portal" : "Operations Dashboard"}
      </span>
      <Badge tone="sky" size="sm">{appViewMode === "portal" ? "Portal view" : "Admin view"}</Badge>
    </div>
    <div className="grid grid-cols-2 gap-2.5">
      <Paper stock="slip" tilt={false} className="p-2.5 space-y-1">
        <span className="font-type text-[10px] text-pencil-text">Orders synced</span>
        <p className="ll-num font-script text-2xl font-bold text-ink-you">24</p>
      </Paper>
      <Paper stock="slip" tilt={false} className="p-2.5 space-y-1">
        <span className="font-type text-[10px] text-pencil-text">Pending triage</span>
        <p className="ll-num font-script text-2xl font-bold text-ink">03</p>
      </Paper>
    </div>
  </Paper>
);

export const AutomationServiceIllustration: React.FC = () => (
  <div className="grid grid-cols-3 gap-2.5 items-center">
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

export const AiServiceIllustration: React.FC = () => (
  <StickyNote color="yellow" fastener="pin" seed="svc-ill-ai" className="w-full min-h-0">
    <StickyNoteTitle className="text-xl">
      <Underline tone="blue">Knowledge → Cited Answer</Underline>
    </StickyNoteTitle>
    <StickyNoteContent className="text-sm leading-relaxed space-y-1.5 pt-1">
      <div className="flex items-center gap-2">
        <Icon name="file-text" size={14} />
        <span>Permitted docs searched safely</span>
      </div>
      <div className="flex items-center gap-2">
        <Icon name="user" size={14} />
        <span>Uncertain requests escalate to staff</span>
      </div>
    </StickyNoteContent>
  </StickyNote>
);
