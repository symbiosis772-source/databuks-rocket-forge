import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
import { useGsapSectionReveal } from "@/components/motion/SmoothMotionProvider";
import { Notebook, NotebookPage, NotebookTitle } from "@/components/ui/notebook";
import { Lettering } from "@/components/ui/lettering";
import { Badge } from "@/components/ui/badge";
import { Stamp } from "@/components/ui/stamp";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Sticker } from "@/components/ui/sticker";
import { Doodle } from "@/components/ui/doodle";

export const HomeProductsSection: React.FC = () => {
  const { openInquiry } = useInquiry();
  const sectionRef = useRef<HTMLElement>(null);
  useGsapSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-10 sm:py-14 px-3 sm:px-6" aria-labelledby="products-section-heading">
      <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10">
        <div data-gsap-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 px-1 sm:px-2">
          <div className="min-w-0 max-w-2xl space-y-2.5">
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
              className="text-3xl sm:text-5xl leading-[1.05]"
            >
              Flagship AI tools in the lab
            </Lettering>
            <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {siteConfig.inHouseProducts.map((prod, idx) => (
            <div key={prod.id} data-gsap-reveal className="min-w-0">
              <Notebook
                as="article"
                binding="spiral"
                side="start"
                pages={2}
                tone={idx === 0 ? "sky" : "tangerine"}
                seed={`prod-nb-${prod.id}`}
                className="flex flex-col justify-between relative min-w-0 ps-10 pe-4 sm:ps-14 sm:pe-6"
              >
                <Sticker
                  name={idx === 0 ? "new" : "beta"}
                  size={58}
                  rotate={idx === 0 ? -8 : 10}
                  className="hidden sm:block absolute -top-5 -end-3 z-20"
                />

                <NotebookPage className="space-y-3.5 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                    <NotebookTitle className="text-2xl sm:text-[1.75rem]">{prod.name}</NotebookTitle>
                    <Stamp
                      text="COMING SOON"
                      shape="rect"
                      ink={idx === 0 ? "ink-you" : "red"}
                      w={136}
                      h={46}
                      tilt={-4}
                    />
                  </div>

                  {/* Hand-drawn Product Sketch Strip */}
                  <div className="p-3.5 rounded-sm bg-slip border border-dashed border-pencil-mark flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon name={idx === 0 ? "message-circle" : "mic"} size={22} className="shrink-0 text-ink-you" />
                      <div className="min-w-0">
                        <span className="font-type text-[11px] uppercase text-pencil-text block">Concept preview</span>
                        <span className="text-sm font-bold text-ink truncate block">
                          {idx === 0 ? "Intent capture → Lead context → CRM" : "Natural voice prompt → Dialogue → Handover"}
                        </span>
                      </div>
                    </div>
                    <Doodle
                      name={idx === 0 ? "paper-plane" : "music-note"}
                      size={36}
                      accent={idx === 0 ? "sky" : "tangerine"}
                      seed={`prod-doodle-${prod.id}`}
                      className="shrink-0"
                    />
                  </div>

                  <p className="font-bold text-ink text-base sm:text-lg leading-snug">{prod.headline}</p>
                  <p className="text-ink-soft text-[15px] sm:text-[16px] leading-relaxed">{prod.description}</p>

                  <ul className="space-y-1.5 pt-1">
                    {prod.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm sm:text-[15px] text-ink">
                        <Icon name="check" size={16} className="mt-1 shrink-0 text-ink-you" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </NotebookPage>

                <div className="pt-5 mt-5 border-t border-dashed border-pencil-mark flex flex-wrap items-center gap-3">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeProductsSection;
