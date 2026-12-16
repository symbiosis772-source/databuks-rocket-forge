import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { portfolioProjects } from "@/data/portfolioData";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { ImageModal } from "@/components/ui/ImageModal";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export const CaseStudyDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = portfolioProjects.find((p) => p.slug === slug);
  const [modalOpen, setModalOpen] = useState(false);

  if (!project) {
    return (
      <div className="px-4 py-20 text-center">
        <Paper stock="card" tape="top" className="mx-auto max-w-lg p-8 space-y-4">
          <h1 className="font-script text-4xl font-bold text-ink">Case study not found</h1>
          <Button asChild>
            <Link to="/portfolio">← Back to portfolio</Link>
          </Button>
        </Paper>
      </div>
    );
  }

  return (
    <div className="pb-6">
      <SEO
        title={`${project.name} — DataBuks Case Study`}
        description={project.shortSummary}
        path={`/portfolio/${project.slug}`}
      />

      <div className="px-3 sm:px-6 pt-4 pb-8">
        <Paper
          as="article"
          stock="paper"
          tape="both"
          tapeKind="washi-dots"
          tilt={false}
          seed={`cs-${project.slug}`}
          className="mx-auto max-w-6xl px-6 pt-8 pb-12 sm:px-12 space-y-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link to="/portfolio" className="font-type text-xs uppercase text-pencil-text hover:underline">
              ← Back to Selected Work
            </Link>
            <div className="flex items-center gap-2">
              <Badge tone="lemon">{project.category}</Badge>
              <Badge tone="sky">{project.industry}</Badge>
            </div>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 items-center">
            <div className="space-y-4">
              <Lettering as="h1" size="lg" tone="teal" wobble={0.3} seed={`cs-h1-${project.slug}`} className="text-4xl sm:text-6xl">
                {project.name}
              </Lettering>
              <p className="text-xl font-bold text-ink">{project.tagline}</p>
              <p className="text-lg text-ink-soft leading-relaxed">{project.shortSummary}</p>

              <div className="pt-2 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <Button asChild size="lg">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <span>Visit Live Platform</span>
                      <Icon name="external-link" size={16} />
                    </a>
                  </Button>
                )}
                <Button asChild variant="outline" size="lg">
                  <Link to="/contact">Discuss a similar project</Link>
                </Button>
              </div>
            </div>

            <Polaroid tape="top" tapeKind="washi-stripes" className="w-full max-w-none" seed={`cs-pol-${project.slug}`}>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="block w-full cursor-zoom-in focus-ring rounded-sm"
                aria-label={`Zoom screenshot of ${project.name}`}
              >
                <PolaroidImage className="aspect-[16/10]">
                  <img src={project.image} alt={`${project.name} UI preview`} />
                </PolaroidImage>
              </button>
              <PolaroidCaption>{project.name} — Click to zoom</PolaroidCaption>
            </Polaroid>
          </div>
        </Paper>
      </div>

      {/* Case Breakdown */}
      <section className="px-3 sm:px-6 py-4">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-8">
          <IndexCard flag="tomato" seed={`cs-ctx-${project.slug}`} className="max-w-none min-h-0">
            <IndexCardHeader className="h-auto pt-4 pb-2">
              <IndexCardTitle>Context &amp; Challenge</IndexCardTitle>
            </IndexCardHeader>
            <IndexCardContent className="space-y-3 text-[15px] leading-7">
              <p><strong className="text-ink">Client context: </strong>{project.clientContext}</p>
              <p><strong className="text-ink">Problem solved: </strong>{project.clientProblem}</p>
            </IndexCardContent>
          </IndexCard>

          <IndexCard flag="grass" seed={`cs-sol-${project.slug}`} className="max-w-none min-h-0">
            <IndexCardHeader className="h-auto pt-4 pb-2">
              <IndexCardTitle>What DataBuks Built</IndexCardTitle>
            </IndexCardHeader>
            <IndexCardContent className="space-y-3 text-[15px] leading-7">
              <p>{project.databuksContribution}</p>
              <ul className="space-y-1.5 pt-1">
                {project.deliveredCapabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2 text-ink">
                    <Icon name="check" size={14} className="mt-1.5 shrink-0 text-ink-you" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </IndexCardContent>
          </IndexCard>
        </div>
      </section>

      {/* Tech Stack + Factual Outcome */}
      <section className="px-3 sm:px-6 py-6">
        <div className="mx-auto max-w-6xl grid md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] gap-8 items-start">
          <Paper stock="paper" rules="ruled" fastener="clip" seed={`cs-out-${project.slug}`} className="p-6 sm:p-8 ps-14 space-y-3">
            <p className="font-type text-xs uppercase text-pencil-text">Summary Outcome</p>
            <p className="text-lg text-ink leading-7">{project.factualOutcome}</p>
          </Paper>

          <StickyNote color="yellow" fastener="pin" seed={`cs-tech-${project.slug}`} className="w-full min-h-0">
            <StickyNoteTitle>Tech Stack</StickyNoteTitle>
            <StickyNoteContent className="pt-2 flex flex-wrap gap-2">
              {project.toolsUsed.map((tool) => (
                <Badge key={tool} variant="outline" size="sm">
                  {tool}
                </Badge>
              ))}
            </StickyNoteContent>
          </StickyNote>
        </div>
      </section>

      <FinalCtaSection />

      <ImageModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        imageSrc={project.image}
        imageAlt={project.name}
      />
    </div>
  );
};

export default CaseStudyDetail;
