import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { siteConfig } from "@/config/siteConfig";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Badge } from "@/components/ui/badge";
import { Stamp } from "@/components/ui/stamp";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SalesAgentProductAnimation } from "@/components/animations/SalesAgentProductAnimation";
import { VoiceAgentProductAnimation } from "@/components/animations/VoiceAgentProductAnimation";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export const Products: React.FC = () => {
  return (
    <div className="pb-6">
      <SEO
        title="Products by DataBuks — Sales Agent & Customizable Voice Agent"
        description="Explore upcoming AI products being developed in-house at DataBuks: Sales Agent and Customizable Voice Agent."
        path="/products"
      />

      {/* Hero Header */}
      <div className="px-3 sm:px-6 pt-4 pb-8">
        <Paper
          as="section"
          stock="paper"
          tape="both"
          tapeKind="washi-dots"
          tilt={false}
          seed="products-hero"
          className="mx-auto max-w-6xl px-6 pt-10 pb-12 sm:px-12"
        >
          <div className="flex items-center gap-2 mb-3">
            <Badge tone="sky" size="sm">In-House Products</Badge>
            <Badge tone="lemon" size="sm">In Development</Badge>
          </div>
          <Lettering
            as="h1"
            size="xl"
            tone="tangerine"
            wobble={0.35}
            seed="products-h1"
            className="text-4xl sm:text-6xl"
          >
            Products by DataBuks
          </Lettering>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft leading-relaxed">
            We&rsquo;re developing our own AI products alongside our client services. Explore what&rsquo;s coming next and talk to us about your business workflow.
          </p>
        </Paper>
      </div>

      {/* Product Sections */}
      <div className="px-3 sm:px-6 space-y-10">
        {siteConfig.inHouseProducts.map((prod, idx) => {
          const isSales = prod.id === "sales-agent";
          return (
            <section key={prod.id} className="mx-auto max-w-6xl">
              <Paper
                as="article"
                stock={isSales ? "paper" : "card"}
                fastener={isSales ? "clip" : "pin"}
                tilt={isSales ? 0.2 : -0.2}
                seed={`product-page-${prod.id}`}
                className="p-6 sm:p-10"
              >
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="font-script text-3xl sm:text-4xl font-bold text-ink">{prod.name}</h2>
                      <Stamp
                        text="COMING SOON"
                        shape="rect"
                        ink={idx === 0 ? "ink-you" : "red"}
                        w={136}
                        h={46}
                        tilt={-4}
                      />
                    </div>
                    <p className="font-bold text-lg text-ink">{prod.headline}</p>
                    <p className="text-[16px] text-ink-soft leading-relaxed">{prod.description}</p>

                    <ul className="space-y-2 pt-2">
                      {prod.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-[15px] text-ink">
                          <Icon name="check" size={16} className="mt-1 shrink-0 text-ink-you" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 flex flex-wrap gap-3">
                      <Button asChild size="lg">
                        <Link to={`/contact?product=${prod.id}`}>
                          <span>Enquire About {prod.name}</span>
                          <Icon name="arrow-right" />
                        </Link>
                      </Button>
                      <Button asChild variant="outline" size="lg">
                        <a href={prod.prototypeUrl} target="_blank" rel="noopener noreferrer">
                          <span>{prod.prototypeLabel}</span>
                          <Icon name="external-link" size={15} />
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div>
                    {isSales ? <SalesAgentProductAnimation /> : <VoiceAgentProductAnimation />}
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

export default Products;
