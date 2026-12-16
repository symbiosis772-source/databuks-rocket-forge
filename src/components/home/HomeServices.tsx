import React from "react";
import { Link } from "react-router-dom";
import { Lettering } from "@/components/ui/lettering";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Corkboard } from "@/components/ui/corkboard";
import { Paper } from "@/components/ui/paper";
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { StickyNote, StickyNoteContent, StickyNoteFooter, StickyNoteTitle } from "@/components/ui/sticky-note";
import { Underline } from "@/components/ui/underline";
import { Ribbon } from "@/components/ui/ribbon";
import { Badge } from "@/components/ui/badge";

export const HomeServices: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 px-3 sm:px-6" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
          <div className="max-w-2xl space-y-3">
            <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-ink-soft">
              Core Capabilities
            </p>
            <Lettering
              as="h2"
              id="services-heading"
              size="lg"
              tone="sky"
              wobble={0.35}
              seed="services-title"
              className="text-4xl sm:text-5xl lg:text-6xl"
            >
              Four practical ways we build for growth
            </Lettering>
            <p className="text-lg text-ink-soft leading-relaxed">
              Practical software systems tailored to your business operations — pinned cleanly onto the workboard.
            </p>
          </div>

          <Button asChild variant="outline" size="lg" className="shrink-0 self-start md:self-auto">
            <Link to="/services">
              <span>Explore All Services</span>
              <Icon name="arrow-right" />
            </Link>
          </Button>
        </div>

        {/* Tactile Looseleaf Corkboard */}
        <div className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Corkboard label="Services corkboard" disabled seed="databuks-services-cork" className="h-full min-h-0" />
          </div>

          <ul
            role="list"
            className="relative grid list-none items-stretch gap-7 p-6 sm:p-10 md:grid-cols-2 lg:grid-cols-6"
          >
            {/* 1. Website Development - Ruled Paper */}
            <li className="lg:col-span-3">
              <Link to="/services/website-development" className="block h-full group focus-ring rounded-sm">
                <Paper
                  as="article"
                  stock="paper"
                  rules="ruled"
                  tilt={0.35}
                  fastener="clip"
                  seed="svc-web"
                  className="flex h-full flex-col justify-between pt-5 pe-6 pb-7 ps-14 transition-transform duration-150 group-hover:-translate-y-1"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 pr-14">
                      <span className="font-type text-xs uppercase text-pencil-text">01 / Presence</span>
                      <Badge tone="sky" size="sm">Websites</Badge>
                    </div>
                    <h3 className="font-script text-3xl font-bold text-ink leading-tight">
                      <Underline tone="blue">Website Development</Underline>
                    </h3>
                    <p className="text-[16px] leading-7 text-ink-soft">
                      Fast editorial websites, landing pages, and e-commerce storefronts structured to turn visitors into qualified enquiries.
                    </p>
                  </div>
                  <div className="pt-5 flex items-center justify-between text-sm font-bold text-ink">
                    <span>Business sites • Storefronts • Enquiry pages</span>
                    <Icon name="arrow-right" />
                  </div>
                </Paper>
              </Link>
            </li>

            {/* 2. Apps & Custom Software - Index Card */}
            <li className="lg:col-span-3">
              <Link to="/services/app-software-development" className="block h-full group focus-ring rounded-sm">
                <IndexCard
                  as="article"
                  flag="tomato"
                  fastener="pin"
                  seed="svc-apps"
                  className="h-full max-w-none min-h-0 transition-transform duration-150 group-hover:-translate-y-1"
                >
                  <IndexCardHeader>
                    <IndexCardTitle className="flex items-center gap-2">
                      <span>Apps &amp; Custom Software</span>
                    </IndexCardTitle>
                    <Badge tone="marker" size="sm">02 / Systems</Badge>
                  </IndexCardHeader>
                  <IndexCardContent className="pt-2 space-y-2 leading-7">
                    <p className="text-ink-soft">
                      Role-based customer portals, distributor dashboards, booking tools, and internal ERPs built directly around your team&rsquo;s daily workflow.
                    </p>
                  </IndexCardContent>
                  <IndexCardFooter className="pt-4 font-bold text-ink">
                    <span>Client portals • Dealer ERPs • Booking tools</span>
                    <Icon name="arrow-right" />
                  </IndexCardFooter>
                </IndexCard>
              </Link>
            </li>

            {/* 3. Business Automation - Graph Paper */}
            <li className="lg:col-span-4">
              <Link to="/services/business-automation" className="block h-full group focus-ring rounded-sm">
                <Paper
                  as="article"
                  stock="graph"
                  rules="graph"
                  tilt={-0.3}
                  tape="top"
                  tapeKind="washi-dots"
                  seed="svc-auto"
                  className="flex h-full flex-col justify-between p-6 sm:p-8 transition-transform duration-150 group-hover:-translate-y-1"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-type text-xs uppercase text-pencil-text">03 / Workflows</span>
                      <Ribbon variant="flag" tone="lemon" size="sm">Save hours weekly</Ribbon>
                    </div>
                    <h3 className="font-script text-3xl font-bold text-ink">
                      Automation &amp; Integrations
                    </h3>
                    <p className="text-[16px] leading-relaxed text-ink-soft max-w-xl">
                      Connect website forms, CRMs, spreadsheets, WhatsApp alerts, and recurring status reports so updates never wait on copy-paste work.
                    </p>
                  </div>
                  <div className="pt-6 flex items-center justify-between text-sm font-bold text-ink border-t border-dashed border-pencil-mark mt-5">
                    <span>CRM routing • Invoice sync • Escalation alerts</span>
                    <Icon name="arrow-right" />
                  </div>
                </Paper>
              </Link>
            </li>

            {/* 4. AI Agents & RAG - Pinned Sticky Note */}
            <li className="lg:col-span-2">
              <Link to="/services/ai-agents" className="block h-full group focus-ring rounded-sm">
                <StickyNote
                  as="article"
                  color="green"
                  fastener="pin"
                  done
                  seed="svc-ai"
                  className="w-full h-full min-h-[15rem] transition-transform duration-150 group-hover:-translate-y-1"
                >
                  <StickyNoteTitle>AI Agents &amp; RAG</StickyNoteTitle>
                  <StickyNoteContent className="text-lg pt-1">
                    Grounded knowledge search, document triage &amp; safe human handover.
                  </StickyNoteContent>
                  <StickyNoteFooter className="flex items-center justify-between font-bold text-ink">
                    <span>Explore AI service</span>
                    <Icon name="arrow-right" size={16} />
                  </StickyNoteFooter>
                </StickyNote>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
