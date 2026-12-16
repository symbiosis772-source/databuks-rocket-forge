import React, { useState } from "react";
import { Link } from "react-router-dom";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
import { Paper } from "@/components/ui/paper";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Lettering } from "@/components/ui/lettering";
import { Annotate } from "@/components/ui/annotate";
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Mascot } from "@/components/ui/mascot";
import { Sticker } from "@/components/ui/sticker";
import { Badge } from "@/components/ui/badge";

export const HomeHero: React.FC = () => {
  const { openInquiry } = useInquiry();
  const [noteDone, setNoteDone] = useState(false);

  return (
    <div className="px-3 sm:px-6 pt-4 pb-8">
      <Paper
        as="section"
        aria-labelledby="hero-title"
        stock="paper"
        tilt={false}
        tape="both"
        tapeKind="washi-dots"
        seed="databuks-hero"
        className="mx-auto max-w-6xl px-6 pt-10 pb-14 sm:px-12 sm:pt-14 sm:pb-16"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          {/* Left Copy Column */}
          <div className="min-w-0 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-pencil-text">
                Software &amp; AI Studio • Worldwide
              </p>
              <Badge tone="lemon" size="sm">Nagpur → Global</Badge>
            </div>

            <Lettering
              as="h1"
              id="hero-title"
              size="xl"
              tone="marker"
              wobble={0.35}
              seed="databuks-hero-h1"
              className="text-5xl sm:text-6xl lg:text-7xl leading-[0.98]"
            >
              Websites, apps and AI that work together.
            </Lettering>

            <p className="max-w-xl text-lg sm:text-xl leading-relaxed text-ink-soft">
              {siteConfig.brand.name} builds{" "}
              <Annotate type="underline" kind="wavy" color="blue" animate delay={350} seed="hero-ul">
                websites, custom software
              </Annotate>{" "}
              and practical{" "}
              <Annotate type="highlight" color="yellow" animate delay={750} seed="hero-hi">
                AI workflows
              </Annotate>{" "}
              for businesses and founders worldwide.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button
                type="button"
                size="lg"
                onClick={() => openInquiry("Website Development")}
                seed="hero-cta-primary"
              >
                <span>Discuss Your Project</span>
                <Icon name="arrow-right" />
              </Button>
              <Button asChild size="lg" variant="outline" seed="hero-cta-work">
                <Link to="/portfolio">
                  <Icon name="globe" />
                  <span>Explore Our Work</span>
                </Link>
              </Button>
            </div>

            <p className="pt-1 text-[15px] text-ink-muted">
              Based in{" "}
              <Annotate type="circle" color="red" animate delay={1150} seed="hero-nagpur" className="mx-1 font-bold text-ink">
                Nagpur, India
              </Annotate>
              . Written scope &amp; direct engineering handover.
            </p>
          </div>

          {/* Right Paper & Sticker Collage */}
          <div
            className="mx-auto flex max-w-full flex-wrap items-start justify-center gap-6 pt-2 lg:relative lg:block lg:h-[32.5rem] lg:w-full lg:max-w-[27rem] lg:pt-0"
          >
            <Polaroid
              seed="hero-polaroid"
              tape="top"
              tapeKind="washi-stripes"
              className="w-60 max-w-full lg:absolute lg:start-0 lg:top-0"
            >
              <PolaroidImage
                scene="hills"
                date="2026"
                label="Hand-drawn software studio sketch"
                seed="hero-hills"
              />
              <PolaroidCaption>shipped for global teams</PolaroidCaption>
            </Polaroid>

            <StickyNote
              color="yellow"
              fastener="pin"
              done={noteDone}
              onDoneChange={setNoteDone}
              doneLabel="Mark checklist item done"
              seed="hero-todo"
              className="w-44 lg:absolute lg:start-[14rem] lg:top-16"
            >
              <StickyNoteTitle>scope</StickyNoteTitle>
              <StickyNoteContent className="text-lg">
                site + portal + CRM webhook synced!
              </StickyNoteContent>
            </StickyNote>

            <IndexCard
              seed="hero-playbook"
              fastener="clip"
              flag="sky"
              hole
              className="min-h-0 w-64 max-w-full lg:absolute lg:start-6 lg:top-[19.5rem]"
            >
              <IndexCardHeader>
                <IndexCardTitle>How we ship</IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent className="text-base leading-6 space-y-0.5">
                <p>1. Map the real workflow</p>
                <p>2. Build &amp; connect tools</p>
                <p>3. Own your code outright</p>
              </IndexCardContent>
              <IndexCardFooter>
                <span className="ll-num font-type text-xs">card no. 001</span>
              </IndexCardFooter>
            </IndexCard>

            <Mascot
              pose="wave"
              size={164}
              className="h-[164px] w-auto lg:absolute lg:end-0 lg:bottom-0"
            />
            <Sticker
              name="rocket"
              size={72}
              rotate={12}
              className="hidden lg:block lg:absolute lg:-top-3 lg:end-3"
            />
          </div>
        </div>
      </Paper>
    </div>
  );
};

export default HomeHero;
