import React from "react";
import { Paper } from "@/components/ui/paper";
import { Badge } from "@/components/ui/badge";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Icon } from "@/components/ui/icon";

export const SalesAgentProductAnimation: React.FC = () => {
  const nodes = [
    { step: "01. Visitor Intent", text: "Understands enquiry topic and required context." },
    { step: "02. Lead Details", text: "Collects name, email/phone, and project summary." },
    { step: "03. Team Handover", text: "Routes qualified conversation to WhatsApp or CRM." },
  ];
  return (
    <Paper stock="graph" rules="graph" tape="top" tilt={0.3} seed="sales-agent-concept" className="p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-dashed border-pencil-mark pb-2">
        <span className="font-type text-xs uppercase text-pencil-text">Sales Agent Flow</span>
        <Badge tone="sky" size="sm">Concept preview</Badge>
      </div>
      <div className="space-y-3">
        {nodes.map((node) => (
          <IndexCard key={node.step} tilt={false} className="min-h-0 max-w-none px-4 pb-4">
            <IndexCardHeader className="h-8">
              <IndexCardTitle className="text-base text-ink-you">{node.step}</IndexCardTitle>
              <Icon name="check" size={14} className="text-green" />
            </IndexCardHeader>
            <IndexCardContent className="text-sm text-ink-soft leading-snug">
              {node.text}
            </IndexCardContent>
          </IndexCard>
        ))}
      </div>
    </Paper>
  );
};

export default SalesAgentProductAnimation;
