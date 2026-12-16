import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { useGsapSectionReveal } from "@/components/motion/SmoothMotionProvider";
import { Folder, FolderTabs, FolderTab, FolderContent } from "@/components/ui/folder";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Lettering } from "@/components/ui/lettering";
import { Annotate } from "@/components/ui/annotate";
import { Mascot } from "@/components/ui/mascot";
import { Doodle } from "@/components/ui/doodle";

const WORKFLOWS = [
  {
    id: "rag",
    tab: "Knowledge RAG",
    title: "Company Knowledge Retrieval",
    subtitle: "Search approved manuals, pricing guides, and SOPs with exact section citations and clear escalation when answers aren't found.",
    badge: "RAG System",
    steps: [
      { n: "01", title: "Staff or Client Question", detail: "Submitted in Slack, web portal, or helpdesk" },
      { n: "02", title: "Permitted Source Search", detail: "Retrieves verified passages from role-gated PDFs & docs" },
      { n: "03", title: "Cited Answer or Handover", detail: "Direct source links or instant route to team owner" },
    ],
  },
  {
    id: "agent",
    tab: "Enquiry Triage",
    title: "AI Enquiry Triage & Routing",
    subtitle: "Capture customer intent, extract structured details from messages, and prepare ready-to-reply CRM tickets for staff review.",
    badge: "AI Agent",
    steps: [
      { n: "01", title: "Incoming Request", detail: "Website brief, email thread, or WhatsApp message" },
      { n: "02", title: "Structured Qualification", detail: "Tags topic, product line, and missing info politely" },
      { n: "03", title: "CRM + Team Review", detail: "Creates ticket with summary — human stays in control" },
    ],
  },
  {
    id: "automation",
    tab: "CRM Sync",
    title: "Form-to-Workspace Sync",
    subtitle: "Validate enquiries, log records cleanly into Google Sheets or HubSpot, trigger alerts, and keep tracking completely transparent.",
    badge: "Automation",
    steps: [
      { n: "01", title: "Enquiry Trigger", detail: "Webhook or form submission fires reliably" },
      { n: "02", title: "Field Validation", detail: "Normalizes phone, email, country, and topic tags" },
      { n: "03", title: "Synced Workspace", detail: "Updates CRM record and notifies owner on WhatsApp" },
    ],
  },
];

export const HomeAiSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useGsapSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-10 sm:py-14 px-3 sm:px-6" aria-labelledby="ai-showcase-heading">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-10 items-start">
        <div data-gsap-reveal className="min-w-0 space-y-4 sm:space-y-5 lg:pt-4">
          <div className="flex items-center justify-between gap-4">
            <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-ink-soft">
              AI Solutions Architecture
            </p>
            <Doodle name="sparkle-trio" size={38} accent="teal" seed="ai-sec-doodle" />
          </div>
          <Lettering
            as="h2"
            id="ai-showcase-heading"
            size="lg"
            tone="teal"
            wobble={0.3}
            seed="home-ai-h2"
            className="text-3xl sm:text-5xl leading-[1.04]"
          >
            Your business knowledge, connected to useful AI.
          </Lettering>
          <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
            Custom knowledge assistants, AI agents, and connected automations grounded on{" "}
            <Annotate type="highlight" color="yellow" seed="ai-sec-hi">
              your approved documents
            </Annotate>{" "}
            — never vague guesses.
          </p>

          <div className="flex items-center gap-4 pt-1">
            <Mascot pose="search" size={76} className="shrink-0" />
            <div className="text-sm text-ink-soft leading-snug">
              <strong className="text-ink block">Grounded &amp; auditable</strong>
              Every retrieval includes direct passage citations and human escalation paths.
            </div>
          </div>

          <div className="pt-1 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/ai-solutions">
                <span>Explore AI Catalogue</span>
                <Icon name="arrow-right" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/services/ai-agents">
                <span>AI Service Details</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Manila File Folder Showcase */}
        <div data-gsap-reveal className="min-w-0 w-full">
          <Folder stock="kraft" defaultValue="rag" className="max-w-none w-full">
            <FolderTabs aria-label="AI workflow examples">
              {WORKFLOWS.map((wf) => (
                <FolderTab key={wf.id} value={wf.id}>
                  {wf.tab}
                </FolderTab>
              ))}
            </FolderTabs>

            {WORKFLOWS.map((wf) => (
              <FolderContent key={wf.id} value={wf.id} seed={`folder-${wf.id}`} className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-script text-2xl sm:text-3xl font-bold text-ink">{wf.title}</h3>
                    <p className="text-sm sm:text-[15px] text-ink-soft mt-1 leading-relaxed">{wf.subtitle}</p>
                  </div>
                  <Badge tone="teal" className="shrink-0">{wf.badge}</Badge>
                </div>

                <div className="grid sm:grid-cols-3 gap-3.5 pt-1">
                  {wf.steps.map((step) => (
                    <IndexCard
                      key={step.n}
                      tilt={false}
                      seed={`wf-${wf.id}-${step.n}`}
                      className="min-h-0 max-w-none px-4 pb-5"
                    >
                      <IndexCardHeader className="h-9">
                        <IndexCardTitle className="text-base sm:text-lg text-ink-you font-type">
                          Step {step.n}
                        </IndexCardTitle>
                      </IndexCardHeader>
                      <IndexCardContent className="leading-snug space-y-1">
                        <p className="font-bold text-ink text-sm">{step.title}</p>
                        <p className="text-xs text-ink-soft">{step.detail}</p>
                      </IndexCardContent>
                    </IndexCard>
                  ))}
                </div>
              </FolderContent>
            ))}
          </Folder>
        </div>
      </div>
    </section>
  );
};

export default HomeAiSection;
