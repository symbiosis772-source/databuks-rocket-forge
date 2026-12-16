import React from "react";
import { Link } from "react-router-dom";
import { AiSolution, SolutionStep } from "@/data/aiSolutionsData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Paper } from "@/components/ui/paper";
import { Separator } from "@/components/ui/separator";

interface SolutionDetailModalProps {
  solution: AiSolution | null;
  onClose: () => void;
}

const getStepBadgeTone = (type: SolutionStep["type"]) => {
  switch (type) {
    case "ai":
      return { label: "AI Assisted", tone: "bubblegum" as const };
    case "deterministic":
      return { label: "Defined Rules", tone: "sky" as const };
    case "human":
      return { label: "Human Review", tone: "tangerine" as const };
    case "input":
      return { label: "Input", tone: "lemon" as const };
    case "output":
      return { label: "Output", tone: "grass" as const };
  }
};

export const SolutionDetailModal: React.FC<SolutionDetailModalProps> = ({ solution, onClose }) => {
  return (
    <Dialog open={!!solution} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[88vh] overflow-y-auto">
        {solution && (
          <div className="space-y-5">
            <DialogHeader>
              <div className="flex items-center gap-2 pb-1">
                <Badge tone="sky" size="sm">{solution.category}</Badge>
                <span className="font-type text-xs text-pencil-text">Configurable example</span>
              </div>
              <DialogTitle className="font-script text-3xl text-ink">{solution.name}</DialogTitle>
              <DialogDescription className="text-base text-ink-soft leading-relaxed">
                {solution.solution}
              </DialogDescription>
            </DialogHeader>

            <Paper stock="graph" rules="graph" tilt={false} className="p-4 space-y-3">
              <p className="font-type text-xs uppercase text-pencil-text">Step-by-step workflow</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {solution.steps.map((step, i) => {
                  const meta = getStepBadgeTone(step.type);
                  return (
                    <div key={step.name} className="p-3 bg-slip border border-pencil-mark/60 rounded-sm space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-type text-[11px] text-pencil-text">0{i + 1}</span>
                        <Badge tone={meta.tone} size="sm">{meta.label}</Badge>
                      </div>
                      <p className="font-bold text-sm text-ink">{step.name}</p>
                      {step.detail && <p className="text-xs text-ink-soft">{step.detail}</p>}
                    </div>
                  );
                })}
              </div>
            </Paper>

            <div className="grid sm:grid-cols-2 gap-5 text-sm">
              <div className="space-y-2">
                <h4 className="font-bold text-ink">Required inputs &amp; access</h4>
                <ul className="space-y-1.5 text-ink-soft">
                  {solution.requiredAccess.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <Icon name="check" size={14} className="mt-1 shrink-0 text-ink-you" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-ink">Typical deliverables</h4>
                <ul className="space-y-1.5 text-ink-soft">
                  {solution.expectedDeliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2">
                      <Icon name="check" size={14} className="mt-1 shrink-0 text-ink-you" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Paper stock="pad" tilt={false} className="p-3.5 text-xs text-ink-soft leading-relaxed">
              <strong className="text-ink">Guardrails &amp; human review: </strong>
              {solution.limitationsAndReview}
            </Paper>

            <Separator variant="stitched" />

            <div className="flex flex-wrap justify-between items-center gap-3">
              <Button type="button" variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button asChild>
                <Link to={`/contact?service=ai-agents`} onClick={onClose}>
                  <span>Discuss This Setup</span>
                  <Icon name="arrow-right" />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default SolutionDetailModal;
