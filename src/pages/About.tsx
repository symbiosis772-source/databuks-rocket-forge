import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
import studioDetailImg from "@/assets/studio-detail.webp";
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Notebook, NotebookPage, NotebookTitle } from "@/components/ui/notebook";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Receipt, ReceiptHeader, ReceiptLine, ReceiptLines, ReceiptTotal } from "@/components/ui/receipt";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export const About: React.FC = () => {
  const { openInquiry } = useInquiry();

  return (
    <div className="pb-6">
      <SEO
        title="About DataBuks — Software & AI Studio in Nagpur, Worldwide"
        description="Learn how DataBuks Technology Services builds reliable websites, custom applications, and AI workflows for businesses worldwide."
        path="/about"
      />

      {/* Hero Paper Sheet */}
      <div className="px-3 sm:px-6 pt-4 pb-8">
        <Paper
          as="section"
          stock="paper"
          tape="both"
          tapeKind="washi-dots"
          tilt={false}
          seed="about-hero"
          className="mx-auto max-w-6xl px-6 pt-10 pb-12 sm:px-12"
        >
          <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 items-center">
            <div className="space-y-4">
              <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-pencil-text">
                About DataBuks • Founded in Nagpur, India
              </p>
              <Lettering
                as="h1"
                size="xl"
                tone="marker"
                wobble={0.35}
                seed="about-h1"
                className="text-4xl sm:text-6xl leading-[1.0]"
              >
                An engineering studio built for practical business software.
              </Lettering>
              <p className="max-w-2xl text-lg text-ink-soft leading-relaxed">
                {siteConfig.brand.legalName} partners with founders, SMEs, and growing enterprises worldwide to build websites, custom applications, automations, and grounded AI systems.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Button type="button" size="lg" onClick={() => openInquiry("Website Development")}>
                  <span>Work With Us</span>
                  <Icon name="arrow-right" />
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/portfolio">
                    <span>See Real Client Work</span>
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex justify-center">
              <Polaroid tape="top" tilt={1.0} seed="about-studio-pol" className="w-full max-w-xs">
                <PolaroidImage className="aspect-[4/3]">
                  <img src={studioDetailImg} alt="DataBuks studio desk and software engineering tools" />
                </PolaroidImage>
                <PolaroidCaption className="text-sm">Nagpur studio • Working worldwide</PolaroidCaption>
              </Polaroid>
            </div>
          </div>
        </Paper>
      </div>

      {/* Spiral Notebook Story + Principles */}
      <section className="px-3 sm:px-6 py-6">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-8 items-start">
          <Notebook binding="spiral" pages={2} tone="sky" seed="about-nb">
            <NotebookPage className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                <NotebookTitle>Why we work this way</NotebookTitle>
                <Badge tone="lemon" size="sm">Nagpur → Global</Badge>
              </div>

              <p className="text-[16px] leading-7 text-ink-soft">
                Too many business software projects fail because agencies hide behind vague retainers, confusing jargon, and generic templates that do not match how a team actually works.
              </p>
              <p className="text-[16px] leading-7 text-ink-soft">
                We take the opposite approach: map the workflow first, agree on written scope upfront, build in clean modular sprints, and hand over complete code ownership without ongoing agency lock-in.
              </p>
              <p className="text-[16px] leading-7 text-ink-soft">
                From our engineering studio in Nagpur, Maharashtra, we serve clients across India, the UK, the UAE, Singapore, Europe, and North America — with direct communication in English and Hindi.
              </p>
            </NotebookPage>
          </Notebook>

          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <StickyNote color="yellow" fastener="pin" seed="about-val-1" className="w-full min-h-0">
              <StickyNoteTitle>Direct Engineering</StickyNoteTitle>
              <StickyNoteContent className="text-base leading-snug pt-1">
                You speak directly with the engineers scoping, designing, and shipping your system — no middle-layer game of telephone.
              </StickyNoteContent>
            </StickyNote>

            <Receipt seed="about-receipt" className="w-full max-w-none">
              <ReceiptHeader>
                <span className="font-script text-2xl font-bold">Studio Commitments</span>
              </ReceiptHeader>
              <ReceiptLines>
                <ReceiptLine price="Yes">Written scope upfront</ReceiptLine>
                <ReceiptLine price="Yes">No hidden retainers</ReceiptLine>
                <ReceiptLine price="Yes">Full source ownership</ReceiptLine>
                <ReceiptLine price="Yes">AI grounded on real docs</ReceiptLine>
              </ReceiptLines>
              <ReceiptTotal label="Zero guesswork" circled="blue">
                100%
              </ReceiptTotal>
            </Receipt>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
};

export default About;
