import React, { useState } from "react";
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
        "Clear navigation, responsive pages across desktop and mobile, and direct enquiry paths.",
      steps: [
        "Clear offer & service overview",
        "Responsive desktop and mobile layouts",
        "Direct contact and WhatsApp actions",
      ],
      renderIllustration: () => <WebsiteServiceIllustration />,
    },
    "app-software-development": {
      label: "Illustrative application structure",
      caption:
        "Customer-facing portals and internal dashboards tailored to your team's daily tasks.",
      steps: [
        "Role-based access & navigation",
        "Dedicated views for daily operations",
        "Consistent sync across web and mobile",
      ],
      renderIllustration: () => <AppServiceIllustration appViewMode={appState} />,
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
    <div className="rounded-3xl border border-[#E4E4E7] bg-white p-5 sm:p-8 shadow-card space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E4E4E7]">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          {active.label}
        </span>

        {slug === "app-software-development" ? (
          <div className="flex items-center gap-2.5">
            <span className="text-xs text-[#475569]">Concept preview</span>
            <div className="inline-flex items-center gap-1.5" role="tablist" aria-label="Application state preview">
              <button
                type="button"
                role="tab"
                aria-selected={appState === "portal"}
                aria-label="Primary portal state"
                onClick={() => setAppState("portal")}
                className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 focus-ring ${
                  appState === "portal" ? "bg-[#2563EB]" : "bg-[#E4E4E7]"
                }`}
              />
              <button
                type="button"
                role="tab"
                aria-selected={appState === "dashboard"}
                aria-label="Operational dashboard state"
                onClick={() => setAppState("dashboard")}
                className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 focus-ring ${
                  appState === "dashboard" ? "bg-[#2563EB]" : "bg-[#E4E4E7]"
                }`}
              />
            </div>
          </div>
        ) : (
          <span className="text-xs text-[#475569]">Concept preview</span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">{active.renderIllustration()}</div>

        <div className="lg:col-span-5 flex flex-col gap-3">
          {active.steps.map((stepText, idx) => (
            <div
              key={stepText}
              className="p-4 rounded-xl bg-[#FAFAFC] border border-[#E4E4E7] flex items-center gap-3.5 text-sm font-medium text-[#0F172A]"
            >
              <span className="w-7 h-7 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <span>{stepText}</span>
            </div>
          ))}

          <p className="text-xs sm:text-sm text-[#475569] pt-2 leading-relaxed">
            {active.caption}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServiceExplanatoryVisual;
