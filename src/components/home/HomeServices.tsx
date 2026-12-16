import React, { useRef } from "react";
import { Link } from "react-router-dom";
import serviceWebsitesImg from "@/assets/services/service-websites.webp";
import serviceAppsImg from "@/assets/services/service-apps.webp";
import serviceAutoImg from "@/assets/services/service-automation.webp";
import serviceAiImg from "@/assets/services/service-ai.webp";
import { useGsapSectionReveal } from "@/components/motion/SmoothMotionProvider";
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
  const sectionRef = useRef<HTMLElement>(null);
  useGsapSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-10 sm:py-14 px-3 sm:px-6" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10">
        <div data-gsap-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 px-1 sm:px-2">
          <div className="min-w-0 max-w-2xl space-y-2.5">
            <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-ink-soft">
              Core Capabilities
            </p>
            <Lettering
              as="h2"
              id="services-heading"
              size="lg"
              tone="sky"
              wobble={0.3}
              seed="services-title"
              className="text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.05]"
            >
              Four practical ways we build for growth
            </Lettering>
            <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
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
        <div className="relative overflow-hidden rounded-sm">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Corkboard label="Services corkboard" disabled seed="databuks-services-cork" className="h-full min-h-0" />
          </div>

          <ul
            role="list"
            className="relative grid list-none items-stretch gap-5 sm:gap-7 p-3.5 sm:p-8 lg:p-10 md:grid-cols-2 lg:grid-cols-6"
          >
            {/* 1. Website Development - Ruled Paper */}
            <li data-gsap-reveal className="min-w-0 lg:col-span-3">
              <Link to="/services/website-development" className="block h-full min-w-0 group focus-ring rounded-sm">
                <Paper
                  as="article"
                  stock="paper"
                  rules="ruled"
                  tilt={0.25}
                  fastener="clip"
                  seed="svc-web"
                  className="flex h-full min-w-0 flex-col justify-between pt-5 pe-4 ps-6 sm:pe-6 sm:ps-12 pb-6 transition-transform duration-150 group-hover:-translate-y-1"
                >
                  <div className="space-y-3 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 sm:pr-12">
                      <span className="font-type text-xs uppercase text-pencil-text">01 / Presence</span>
                      <Badge tone="sky" size="sm">Websites</Badge>
                    </div>
                    <h3 className="font-script text-2xl sm:text-3xl font-bold text-ink leading-tight">
                      <Underline tone="blue">Website Development</Underline>
                    </h3>
                    <div className="rounded-sm overflow-hidden border border-pencil-mark/60 bg-desk-deep/20 aspect-[16/9]">
                      <img
                        src={serviceWebsitesImg}
                        alt="Responsive website desktop and mobile wireframe architecture"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-[15px] sm:text-[16px] leading-relaxed text-ink-soft">
                      Fast editorial websites, landing pages, and e-commerce storefronts structured to turn visitors into qualified enquiries.
                    </p>
                  </div>
                  <div className="pt-4 mt-2 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-ink">
                    <span className="truncate">Business sites • Storefronts • Enquiry pages</span>
                    <Icon name="arrow-right" className="shrink-0" />
                  </div>
                </Paper>
              </Link>
            </li>

            {/* 2. Apps & Custom Software - Index Card */}
            <li data-gsap-reveal className="min-w-0 lg:col-span-3">
              <Link to="/services/app-software-development" className="block h-full min-w-0 group focus-ring rounded-sm">
                <IndexCard
                  as="article"
                  flag="tomato"
                  fastener="pin"
                  seed="svc-apps"
                  className="h-full w-full min-w-0 max-w-none min-h-0 px-4 sm:px-5 pb-6 transition-transform duration-150 group-hover:-translate-y-1"
                >
                  <IndexCardHeader className="h-auto pt-4 pb-2 flex-wrap gap-2">
                    <IndexCardTitle className="text-xl sm:text-[1.6rem] whitespace-normal">
                      Apps &amp; Custom Software
                    </IndexCardTitle>
                    <Badge tone="marker" size="sm">02 / Systems</Badge>
                  </IndexCardHeader>
                  <IndexCardContent className="pt-2 space-y-3 leading-relaxed">
                    <div className="rounded-sm overflow-hidden border border-pencil-mark/60 bg-desk-deep/20 aspect-[16/9]">
                      <img
                        src={serviceAppsImg}
                        alt="Custom portal dashboard on desktop display and companion tablet"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-[15px] sm:text-[16px] text-ink-soft">
                      Role-based customer portals, distributor dashboards, booking tools, and internal ERPs built directly around your team&rsquo;s daily workflow.
                    </p>
                  </IndexCardContent>
                  <IndexCardFooter className="pt-4 text-xs sm:text-sm font-bold text-ink">
                    <span className="truncate">Client portals • Dealer ERPs • Booking tools</span>
                    <Icon name="arrow-right" className="shrink-0" />
                  </IndexCardFooter>
                </IndexCard>
              </Link>
            </li>

            {/* 3. Business Automation - Graph Paper */}
            <li data-gsap-reveal className="min-w-0 lg:col-span-3">
              <Link to="/services/business-automation" className="block h-full min-w-0 group focus-ring rounded-sm">
                <Paper
                  as="article"
                  stock="graph"
                  rules="graph"
                  tilt={-0.25}
                  tape="top"
                  tapeKind="washi-dots"
                  seed="svc-auto"
                  className="flex h-full min-w-0 flex-col justify-between p-5 sm:p-6 transition-transform duration-150 group-hover:-translate-y-1"
                >
                  <div className="space-y-3 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-type text-xs uppercase text-pencil-text">03 / Workflows</span>
                      <Ribbon variant="flag" tone="lemon" size="sm">Save hours weekly</Ribbon>
                    </div>
                    <h3 className="font-script text-2xl sm:text-3xl font-bold text-ink">
                      Automation &amp; Integrations
                    </h3>
                    <div className="rounded-sm overflow-hidden border border-pencil-mark/60 bg-desk-deep/20 aspect-[16/9]">
                      <img
                        src={serviceAutoImg}
                        alt="Connected node automation pipeline diagram across dual monitors"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-[15px] sm:text-[16px] leading-relaxed text-ink-soft">
                      Connect website forms, CRMs, spreadsheets, WhatsApp alerts, and recurring status reports so updates never wait on copy-paste work.
                    </p>
                  </div>
                  <div className="pt-4 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-ink border-t border-dashed border-pencil-mark mt-4">
                    <span className="truncate">CRM routing • Invoice sync • Alerts</span>
                    <Icon name="arrow-right" className="shrink-0" />
                  </div>
                </Paper>
              </Link>
            </li>

            {/* 4. AI Agents & RAG - Pinned Sticky Note / Card */}
            <li data-gsap-reveal className="min-w-0 lg:col-span-3">
              <Link to="/services/ai-agents" className="block h-full min-w-0 group focus-ring rounded-sm">
                <StickyNote
                  as="article"
                  color="green"
                  fastener="pin"
                  done
                  seed="svc-ai"
                  className="w-full h-full min-w-0 min-h-0 p-5 sm:p-6 pt-7 transition-transform duration-150 group-hover:-translate-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-type text-xs uppercase text-ink-soft">04 / Intelligence</span>
                  </div>
                  <StickyNoteTitle className="text-2xl sm:text-3xl">AI Agents &amp; RAG</StickyNoteTitle>
                  <div className="my-2 rounded-sm overflow-hidden border border-pencil-mark/60 bg-desk-deep/20 aspect-[16/9]">
                    <img
                      src={serviceAiImg}
                      alt="Document retrieval AI and grounded answer system display"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <StickyNoteContent className="text-[15px] sm:text-base leading-relaxed font-hand pt-1">
                    Grounded knowledge search across approved documents, structured enquiry triage, and clean human handover.
                  </StickyNoteContent>
                  <StickyNoteFooter className="flex items-center justify-between font-bold text-ink text-xs sm:text-sm pt-3">
                    <span>Explore AI &amp; RAG service</span>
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
