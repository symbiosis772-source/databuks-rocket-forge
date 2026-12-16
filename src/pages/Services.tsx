import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { servicesData } from "@/data/servicesData";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Underline } from "@/components/ui/underline";
import { ServiceExplanatoryVisual } from "@/components/services/ServiceExplanatoryVisual";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export const Services: React.FC = () => {
  const orderedSlugs = [
    "website-development",
    "app-software-development",
    "business-automation",
    "ai-agents",
  ];

  return (
    <div className="pb-6">
      <SEO
        title="Software, Website & AI Services — DataBuks"
        description="Explore DataBuks services: Website Development, Apps & Custom Software, Business Automation, and AI Agents & RAG Systems for global teams."
        path="/services"
      />

      {/* Hero Paper Sheet */}
      <div className="px-3 sm:px-6 pt-4 pb-8">
        <Paper
          as="section"
          stock="paper"
          rules="ruled"
          tape="both"
          tapeKind="washi-dots"
          tilt={false}
          seed="services-hero"
          className="mx-auto max-w-6xl px-6 pt-10 pb-12 sm:px-12"
        >
          <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-pencil-text">
            Services Index
          </p>
          <Lettering
            as="h1"
            size="xl"
            tone="sky"
            wobble={0.35}
            seed="services-page-h1"
            className="text-4xl sm:text-6xl mt-3"
          >
            Four practical ways we build for your business.
          </Lettering>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft leading-relaxed">
            Whether you need a customer-facing website, a custom operations portal, automated workflows, or grounded AI assistance, every project begins with clear written scope.
          </p>
        </Paper>
      </div>

      {/* Editorial Service Rows */}
      <div className="px-3 sm:px-6 space-y-10">
        {orderedSlugs.map((slug, idx) => {
          const svc = servicesData[slug];
          if (!svc) return null;
          return (
            <section key={svc.slug} className="mx-auto max-w-6xl">
              <Paper
                stock={idx % 2 === 0 ? "paper" : "card"}
                fastener={idx % 2 === 0 ? "clip" : "pin"}
                tilt={idx % 2 === 0 ? 0.25 : -0.25}
                seed={`svc-row-${svc.slug}`}
                className="p-6 sm:p-10"
              >
                <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-8 items-center">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="font-type text-xs text-pencil-text">0{idx + 1}</span>
                      <Badge tone={idx % 2 === 0 ? "sky" : "marker"} size="sm">
                        {svc.name}
                      </Badge>
                    </div>
                    <h2 className="font-script text-3xl sm:text-4xl font-bold text-ink">
                      <Underline tone="blue">{svc.name}</Underline>
                    </h2>
                    <p className="text-lg font-medium text-ink leading-snug">
                      {svc.heroHeadline}
                    </p>
                    <p className="text-[16px] text-ink-soft leading-relaxed">
                      {svc.shortTagline}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-3">
                      <Button asChild size="lg">
                        <Link to={`/services/${svc.slug}`}>
                          <span>Explore {svc.name}</span>
                          <Icon name="arrow-right" />
                        </Link>
                      </Button>
                      <Button asChild variant="outline" size="lg">
                        <Link to={`/contact?service=${svc.slug}`}>
                          <span>Enquire</span>
                        </Link>
                      </Button>
                    </div>
                  </div>

                  <div>
                    <ServiceExplanatoryVisual slug={svc.slug} />
                  </div>
                </div>
              </Paper>
            </section>
          );
        })}
      </div>

      <FinalCtaSection />
    </div>
  );
};

export default Services;
