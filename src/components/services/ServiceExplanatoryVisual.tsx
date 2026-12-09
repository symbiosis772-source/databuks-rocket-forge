import React from "react";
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
  const details: Record<
    string,
    {
      label: string;
      caption: string;
      steps: string[];
      renderIllustration: () => React.ReactNode;
    }
  > = {
    "website-development": {
      label: "Illustrative website structure",
      caption:
        "Clear navigation, responsive pages across desktop and mobile, and prominent enquiry paths.",
      steps: [
        "Clear offer & service structure",
        "Responsive desktop and mobile layouts",
        "Direct contact and WhatsApp actions",
      ],
      renderIllustration: () => <WebsiteServiceIllustration />,
    },
    "app-software-development": {
      label: "Illustrative application structure",
      caption:
        "Customer-facing portals and internal dashboards built around your team's specific roles and tasks.",
      steps: [
        "Role-based navigation & permissions",
        "Dedicated views for daily operations",
        "Consistent sync across web and mobile",
      ],
      renderIllustration: () => <AppServiceIllustration />,
    },
    "business-automation": {
      label: "Illustrative automation flow",
      caption:
        "Connect forms, spreadsheets, CRMs and team notifications so updates happen without manual repetition.",
      steps: [
        "Event received from web form or tool",
        "Details checked and formatted cleanly",
        "Target systems updated and team notified",
      ],
      renderIllustration: () => <AutomationServiceIllustration />,
    },
    "ai-agents": {
      label: "Illustrative AI workflow",
      caption:
        "Assistants grounded in approved company materials with clear boundaries and direct handover to your team.",
      steps: [
        "Question matched against approved docs",
        "Answer drafted with source references",
        "Escalation to staff when human review is needed",
      ],
      renderIllustration: () => <AiServiceIllustration />,
    },
  };

  const active = details[slug] || details["website-development"];

  return (
    <div className="rounded-3xl border border-[#D9E1F1] dark:border-[#2B3853] bg-[#FFFFFF] dark:bg-[#151E33] p-5 sm:p-7 shadow-card space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#D9E1F1] dark:border-[#2B3853]">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB]">
          {active.label}
        </span>
        <span className="text-xs text-[#52617B] dark:text-[#B6C2D9]">
          Concept preview
        </span>
      </div>

      {active.renderIllustration()}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
        {active.steps.map((stepText, idx) => (
          <div
            key={stepText}
            className="p-3.5 rounded-xl bg-[#EDF1FC]/70 dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] flex items-center gap-3 text-xs sm:text-sm font-medium text-[#15203A] dark:text-[#F4F7FF]"
          >
            <span className="w-6 h-6 rounded-lg bg-[#5146E5]/10 dark:bg-[#635BFF]/20 text-[#5146E5] dark:text-[#62DDEB] font-mono text-xs font-bold flex items-center justify-center shrink-0">
              {idx + 1}
            </span>
            <span>{stepText}</span>
          </div>
        ))}
      </div>

      <p className="text-xs sm:text-sm text-[#52617B] dark:text-[#B6C2D9]">
        {active.caption}
      </p>
    </div>
  );
};

export default ServiceExplanatoryVisual;
