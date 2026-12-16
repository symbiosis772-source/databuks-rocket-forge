import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Highlight } from "@/components/ui/highlight";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Sticker } from "@/components/ui/sticker";
import FinalCtaSection from "@/components/home/FinalCtaSection";

const SCOPE_GUIDANCE = [
  {
    id: "landing",
    range: "Under ₹25,000",
    typicalFit: "Focused landing pages & single-page business sites",
    scope:
      "Single-page responsive design, essential contact/WhatsApp actions, fast mobile loading, and clean technical SEO.",
    stock: "paper" as const,
    popular: false,
  },
  {
    id: "company",
    range: "₹25,000 – ₹50,000",
    typicalFit: "Multi-page company websites & catalogues",
    scope:
      "Multi-page business sites (Home, About, Services, Contact, Portfolio), custom enquiry routing, and responsive layouts.",
    stock: "card" as const,
    popular: true,
  },
  {
    id: "commerce",
    range: "₹50,000 – ₹1,00,000",
    typicalFit: "E-commerce stores & workflow automations",
    scope:
      "Storefronts with checkout/payments, multi-step webhook automations, CRM syncing, or focused internal dashboards.",
    stock: "paper" as const,
    popular: false,
  },
  {
    id: "webapp",
    range: "₹1,00,000 – ₹3,00,000",
    typicalFit: "Custom portals, SaaS MVPs & internal systems",
    scope:
      "Role-based access control, relational databases, quotation workflows, and self-service customer portals.",
    stock: "paper" as const,
    popular: false,
  },
  {
    id: "erp",
    range: "₹3,00,000+",
    typicalFit: "Complex distribution ERPs & custom AI systems",
    scope:
      "Multi-branch operational software, grounded RAG knowledge pipelines, bounded AI agents, and full deployment ownership.",
    stock: "paper" as const,
    popular: false,
  },
];

export const Pricing: React.FC = () => {
  const { openInquiry } = useInquiry();

  return (
    <div className="pb-6">
      <SEO
        title="Project Scope & Estimates — DataBuks Transparent Pricing"
        description="Understand how DataBuks estimates website, software, and automation projects. Clear written scopes, milestone reviews, and transparent pricing."
        path="/pricing"
      />

      <div className="px-3 sm:px-6 pt-4 pb-8">
        <Paper
          as="section"
          stock="paper"
          tape="both"
          tapeKind="washi-dots"
          tilt={false}
          seed="pricing-hero"
          className="mx-auto max-w-6xl px-6 pt-10 pb-12 sm:px-12 space-y-4"
        >
          <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-pencil-text">
            Transparent Scoping
          </p>
          <Lettering
            as="h1"
            size="xl"
            tone="marker"
            wobble={0.35}
            seed="pricing-h1"
            className="text-4xl sm:text-6xl"
          >
            Clear written scopes before a single line is billed.
          </Lettering>
          <p className="max-w-2xl text-lg text-ink-soft leading-relaxed">
            {siteConfig.verificationPolicy.strictScopePolicy} Below are typical scope bands to help orient project complexity.
          </p>
        </Paper>
      </div>

      <section className="px-3 sm:px-6 py-6">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {SCOPE_GUIDANCE.map((tier) => (
            <Card
              key={tier.id}
              as="article"
              stock={tier.stock}
              tape="top"
              tapeKind={tier.popular ? "washi-stripes" : "masking"}
              seed={`price-${tier.id}`}
              className="relative flex flex-col justify-between"
            >
              {tier.popular && (
                <Sticker
                  name="first-place"
                  size={68}
                  rotate={10}
                  className="absolute -top-8 -end-3 z-10"
                />
              )}
              <CardHeader>
                <CardTitle className="text-3xl font-bold">
                  {tier.popular ? <Highlight>{tier.range}</Highlight> : tier.range}
                </CardTitle>
                <CardDescription className="font-bold text-ink text-base pt-1">
                  {tier.typicalFit}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 text-[15px] text-ink-soft leading-relaxed">
                <p>{tier.scope}</p>
              </CardContent>
              <CardFooter className="pt-4">
                <Button
                  type="button"
                  variant={tier.popular ? "default" : "outline"}
                  className="w-full"
                  onClick={() => openInquiry("Website Development")}
                >
                  <span>Discuss This Scope</span>
                  <Icon name="arrow-right" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mx-auto max-w-6xl mt-10">
          <Paper stock="pad" rules="pad" tilt={false} className="p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge tone="grass" size="sm">Ownership</Badge>
                <h2 className="font-script text-2xl font-bold text-ink">
                  Source code &amp; infrastructure belong to you
                </h2>
              </div>
              <p className="text-sm text-ink-soft">
                All final codebases, cloud deployments, and domain setups transfer directly to your organisation on launch.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/contact">Request Detailed Estimate</Link>
            </Button>
          </Paper>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
};

export default Pricing;
