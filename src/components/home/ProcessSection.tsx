import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "@/config/siteConfig";
import studioDeskImg from "@/assets/studio-detail.webp";
import { useGsapSectionReveal } from "@/components/motion/SmoothMotionProvider";
import { Lettering } from "@/components/ui/lettering";
import { Receipt, ReceiptHeader, ReceiptLine, ReceiptLines, ReceiptTotal } from "@/components/ui/receipt";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid";
import { Sticker } from "@/components/ui/sticker";
import { Icon } from "@/components/ui/icon";

const STAGES = [
  { step: "01. Understand", summary: "Map goals, real workflow bottlenecks, and required tools.", tag: "Discovery" },
  { step: "02. Written Plan", summary: "Confirm exact features, architecture, and clear timeline upfront.", tag: "Scope" },
  { step: "03. Sprint Build", summary: "Ship real working software iteratively with staged previews.", tag: "Engineering" },
  { step: "04. Launch & Own", summary: "Deploy live, hand over clean source code, and document everything.", tag: "Handover" },
];

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useGsapSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-10 sm:py-14 px-3 sm:px-6" aria-labelledby="process-heading">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] gap-10 items-center">
        {/* Itemised Studio Receipt */}
        <div data-gsap-reveal className="relative min-w-0 flex justify-center">
          <Receipt seed="process-receipt" className="w-full max-w-xs sm:max-w-sm">
            <ReceiptHeader>
              <span className="font-script text-2xl font-bold text-ink">DataBuks Build Spec</span>
              <span className="font-type text-xs text-pencil-text">Nagpur → Worldwide</span>
            </ReceiptHeader>
            <ReceiptLines>
              {STAGES.map((item) => (
                <ReceiptLine key={item.step} price={item.tag}>
                  <span className="font-bold block text-ink">{item.step}</span>
                  <span className="text-xs text-ink-soft font-hand block">{item.summary}</span>
                </ReceiptLine>
              ))}
            </ReceiptLines>
            <ReceiptTotal label="Code Ownership" circled="red" seed="receipt-total">
              100%
            </ReceiptTotal>
          </Receipt>
          <Sticker
            name="stamp-approved"
            size={68}
            rotate={-10}
            className="hidden sm:block absolute -bottom-4 -end-2"
          />
        </div>

        {/* Studio Overview & Metrics */}
        <div data-gsap-reveal className="min-w-0 space-y-6 sm:space-y-8">
          <div className="space-y-3">
            <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-ink-soft">
              How We Work Worldwide
            </p>
            <Lettering
              as="h2"
              id="process-heading"
              size="lg"
              tone="teal"
              wobble={0.3}
              seed="process-h2"
              className="text-3xl sm:text-5xl leading-[1.05]"
            >
              From an idea to software your team relies on
            </Lettering>
            <p className="text-base sm:text-lg text-ink-soft leading-relaxed">
              {siteConfig.brand.legalName} works directly with founders and operational teams in India, Europe, the Middle East, and North America — with direct engineering access from kickoff to handover.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
            <IndexCard stack={1} flag="sky" seed="stat-systems" className="min-h-0 max-w-none">
              <IndexCardHeader className="h-9">
                <IndexCardTitle className="font-type text-xs uppercase text-pencil-text">
                  Systems Built
                </IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent>
                <p className="ll-num font-script text-4xl sm:text-5xl font-bold text-ink-you">12+</p>
                <p className="text-sm text-ink-soft mt-1">Websites, portals &amp; apps live</p>
              </IndexCardContent>
            </IndexCard>

            <IndexCard stack={1} flag="tangerine" seed="stat-services" className="min-h-0 max-w-none">
              <IndexCardHeader className="h-9">
                <IndexCardTitle className="font-type text-xs uppercase text-pencil-text">
                  Core Practices
                </IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent>
                <p className="ll-num font-script text-4xl sm:text-5xl font-bold text-ink-you">4</p>
                <p className="text-sm text-ink-soft mt-1">Web, Apps, Automation &amp; AI</p>
              </IndexCardContent>
            </IndexCard>

            <Polaroid tape="top" tilt={0.8} seed="process-studio-desk" className="w-full max-w-none p-2.5 pb-2">
              <PolaroidImage className="aspect-[16/10]">
                <img src={studioDeskImg} alt="Minimalist software studio desk and engineering workspace" loading="lazy" />
              </PolaroidImage>
              <PolaroidCaption className="text-xs sm:text-sm pt-1">
                Nagpur studio • Global clients
              </PolaroidCaption>
            </Polaroid>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[15px]">
            <Link to="/pricing" className="inline-flex items-center gap-1.5 font-bold text-link underline underline-offset-4 hover:ll-swipe">
              <span>See how pricing &amp; scoping work</span>
              <Icon name="arrow-right" size={16} />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-1.5 font-bold text-ink underline underline-offset-4 hover:ll-swipe">
              <span>About our studio</span>
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
