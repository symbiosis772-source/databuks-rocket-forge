import React from "react";
import { Paper } from "@/components/ui/paper";
import { Badge } from "@/components/ui/badge";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { Icon } from "@/components/ui/icon";
import { Doodle } from "@/components/ui/doodle";

export const VoiceAgentProductAnimation: React.FC = () => {
  const bars = [14, 24, 34, 18, 38, 26, 20, 32, 16, 28, 22, 14];
  return (
    <Paper stock="graph" rules="graph" tape="top" tilt={-0.25} seed="voice-agent-concept" className="p-4 sm:p-6 space-y-4 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-pencil-mark pb-2">
        <span className="font-type text-xs uppercase text-pencil-text">Customizable Voice Flow</span>
        <div className="flex items-center gap-2">
          <Doodle name="music-note" size={28} accent="tangerine" />
          <Badge tone="tangerine" size="sm">Concept preview</Badge>
        </div>
      </div>

      <div className="p-3.5 rounded-sm bg-slip border border-dashed border-pencil-mark flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-ink font-bold text-sm shrink-0">
          <Icon name="mic" size={18} />
          <span>Voice dialogue</span>
        </div>
        <div className="flex items-center gap-1.5 h-9" aria-hidden="true">
          {bars.map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full bg-marker inline-block"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <StickyNote color="yellow" seed="voice-n1" className="w-full min-h-0 pt-5">
          <StickyNoteTitle className="text-lg">Custom Scripts</StickyNoteTitle>
          <StickyNoteContent className="text-sm">
            Configured around your business questions &amp; scheduling prompts.
          </StickyNoteContent>
        </StickyNote>
        <StickyNote color="blue" seed="voice-n2" className="w-full min-h-0 pt-5">
          <StickyNoteTitle className="text-lg">Clean Escalation</StickyNoteTitle>
          <StickyNoteContent className="text-sm">
            Direct transfer path to your team whenever callers need staff help.
          </StickyNoteContent>
        </StickyNote>
      </div>
    </Paper>
  );
};

export default VoiceAgentProductAnimation;
