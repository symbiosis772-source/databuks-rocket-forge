import React from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
import { Notebook, NotebookPage, NotebookTitle } from "@/components/ui/notebook";
import { Lettering } from "@/components/ui/lettering";
import { Badge } from "@/components/ui/badge";
import { Stamp } from "@/components/ui/stamp";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Sticker } from "@/components/ui/sticker";

export const HomeProductsSection: React.FC = () => {
  const { openInquiry } = useInquiry();

  return (
    <section className="py-12 sm:py-16 px-3 sm:px-6" aria-labelledby="products-section-heading">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-ink-soft">
                Upcoming In-House Products
              </p>
              <Badge tone="sky" size="sm">New</Badge>
            </div>
            <Lettering
              as="h2"
              id="products-section-heading"
              size="lg"
              tone="tangerine"
              wobble={0.3}
              seed="home-products-h2"
              className="text-4xl sm:text-5xl"
            >
              Flagship AI tools in the lab
            </Lettering>
            <p className="text-lg text-ink-soft leading-relaxed">
              Alongside client work, we are developing modular conversational products built around real business enquiry and voice workflows.
            </p>
          </div>

          <Button asChild variant="outline" size="lg" className="shrink-0 self-start md:self-auto">
            <Link to="/products">
              <span>View Products Page</span>
              <Icon name="arrow-right" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {siteConfig.inHouseProducts.map((prod, idx) => (
            <Notebook
              key={prod.id}
              as="article"
              binding="spiral"
              side="start"
              pages={2}
              tone={idx === 0 ? "sky" : "tangerine"}
              seed={`prod-nb-${prod.id}`}
              className="flex flex-col justify-between relative"
            >
              <Sticker
                name={idx === 0 ? "new" : "beta"}
                size={60}
                rotate={idx === 0 ? -8 : 10}
                className="hidden sm:block absolute -top-5 -end-3 z-20"
              />

              <NotebookPage className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                  <NotebookTitle>{prod.name}</NotebookTitle>
                  <Stamp
                    text="COMING SOON"
                    shape="rect"
                    ink={idx === 0 ? "ink-you" : "red"}
                    w={156}
                    h={54}
                    tilt={-4}
                  />
                </div>

                <p className="font-bold text-ink text-lg leading-snug">{prod.headline}</p>
                <p className="text-ink-soft text-[16px] leading-7">{prod.description}</p>

                <ul className="space-y-1.5 pt-2">
                  {prod.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[15px] text-ink">
                      <Icon name="check" size={16} className="mt-1.5 shrink-0 text-ink-you" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </NotebookPage>

              <div className="pt-6 mt-6 border-t border-dashed border-pencil-mark flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  onClick={() => openInquiry(prod.name)}
                >
                  <span>Enquire About {prod.name}</span>
                  <Icon name="arrow-right" />
                </Button>
                <Button asChild variant="outline">
                  <a href={prod.prototypeUrl} target="_blank" rel="noopener noreferrer">
                    <span>{prod.prototypeLabel}</span>
                    <Icon name="external-link" size={14} />
                  </a>
                </Button>
              </div>
            </Notebook>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeProductsSection;
