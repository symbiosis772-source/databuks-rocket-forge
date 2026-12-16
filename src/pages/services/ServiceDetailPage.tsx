import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import SEO from "@/components/SEO";
import { servicesData, ServicePageData } from "@/data/servicesData";
import { portfolioProjects } from "@/data/portfolioData";
import { useInquiry } from "@/context/InquiryContext";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid";
import { Receipt, ReceiptHeader, ReceiptLine, ReceiptLines, ReceiptTotal } from "@/components/ui/receipt";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ServiceExplanatoryVisual } from "@/components/services/ServiceExplanatoryVisual";
import { ImageModal } from "@/components/ui/ImageModal";
import FinalCtaSection from "@/components/home/FinalCtaSection";

interface ServiceDetailPageProps {
  forcedSlug?: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ forcedSlug }) => {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  const slug = forcedSlug || serviceSlug || "website-development";
  const data: ServicePageData = servicesData[slug] || servicesData["website-development"];
  const { openInquiry } = useInquiry();
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null);

  const relevantProjects = portfolioProjects.filter((p) =>
    data.caseStudySlugs.includes(p.slug)
  );

  return (
    <div className="pb-6">
      <SEO
        title={`${data.name} — DataBuks Software Services`}
        description={data.heroSubtitle}
        path={`/services/${data.slug}`}
      />

      {/* 1. Service Hero Paper */}
      <div className="px-3 sm:px-6 pt-4 pb-8">
        <Paper
          as="section"
          stock="paper"
          tape="both"
          tapeKind="washi-dots"
          tilt={false}
          seed={`svc-detail-${data.slug}`}
          className="mx-auto max-w-6xl px-6 pt-10 pb-12 sm:px-12"
        >
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 items-center">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Link to="/services" className="font-type text-xs uppercase text-pencil-text hover:underline">
                  ← All Services
                </Link>
                <Badge tone="marker" size="sm">{data.name}</Badge>
              </div>
              <Lettering
                as="h1"
                size="lg"
                tone="marker"
                wobble={0.3}
                seed={`svc-h1-${data.slug}`}
                className="text-4xl sm:text-5xl leading-[1.02]"
              >
                {data.heroHeadline}
              </Lettering>
              <p className="text-lg text-ink-soft leading-relaxed">{data.heroSubtitle}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Button type="button" size="lg" onClick={() => openInquiry(data.name)}>
                  <span>Discuss {data.name}</span>
                  <Icon name="arrow-right" />
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to={`/contact?service=${data.slug}`}>
                    <span>Full Enquiry Form</span>
                  </Link>
                </Button>
              </div>
            </div>

            <div>
              <ServiceExplanatoryVisual slug={data.slug} />
            </div>
          </div>
        </Paper>
      </div>

      {/* 2. Who Is This For + Problems Solved */}
      <section className="px-3 sm:px-6 py-8">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-8 items-start">
          <Paper stock="card" rules="index" fastener="clip" seed={`svc-for-${data.slug}`} className="p-6 sm:p-8 space-y-4">
            <p className="font-type text-xs uppercase text-pencil-text">Who this is designed for</p>
            <h2 className="font-script text-3xl font-bold text-ink">{data.whoIsThisFor.summary}</h2>
            <div className="space-y-3 pt-2">
              {data.whoIsThisFor.points.map((pt) => (
                <div key={pt.title} className="border-t border-dashed border-pencil-mark/60 pt-2.5">
                  <h3 className="font-bold text-ink text-base">{pt.title}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{pt.detail}</p>
                </div>
              ))}
            </div>
          </Paper>

          <div className="space-y-4">
            <h2 className="font-script text-3xl font-bold text-ink px-1">Common bottlenecks we fix</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {data.problemsSolved.map((prob, idx) => (
                <StickyNote
                  key={prob.title}
                  color={idx % 2 === 0 ? "yellow" : "blue"}
                  fastener="pin"
                  seed={`prob-${data.slug}-${idx}`}
                  className="w-full min-h-0"
                >
                  <StickyNoteTitle className="text-xl">{prob.title}</StickyNoteTitle>
                  <StickyNoteContent className="text-[15px] leading-snug pt-1">
                    {prob.description}
                  </StickyNoteContent>
                </StickyNote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. What We Build + Deliverables */}
      <section className="px-3 sm:px-6 py-8">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            {data.whatWeCanBuild.map((group) => (
              <IndexCard key={group.title} flag="sky" seed={`build-${group.title}`} className="max-w-none min-h-0">
                <IndexCardHeader className="h-auto pt-4 pb-2">
                  <IndexCardTitle className="text-xl">{group.title}</IndexCardTitle>
                </IndexCardHeader>
                <IndexCardContent className="space-y-3 leading-snug">
                  <p className="text-sm text-ink-soft">{group.description}</p>
                  <ul className="space-y-1.5 text-sm text-ink">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Icon name="check" size={14} className="mt-1 shrink-0 text-ink-you" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </IndexCardContent>
              </IndexCard>
            ))}
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] gap-8 items-start">
            <Paper stock="paper" rules="ruled" tape="top" seed={`svc-del-${data.slug}`} className="p-5 sm:p-8 sm:ps-14 space-y-4">
              <p className="font-type text-xs uppercase text-pencil-text">Deliverables &amp; Process</p>
              <h2 className="font-script text-3xl font-bold text-ink">Typical deliverables included</h2>
              <ul className="grid sm:grid-cols-2 gap-3 pt-1">
                {data.typicalDeliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-[15px] text-ink">
                    <Icon name="check" size={15} className="mt-1 shrink-0 text-green" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </Paper>

            <Receipt seed={`svc-cost-${data.slug}`} className="w-full max-w-none">
              <ReceiptHeader>
                <span className="font-script text-2xl font-bold">Scope Factors</span>
                <span className="font-type text-xs text-pencil-text">What shapes timing &amp; cost</span>
              </ReceiptHeader>
              <ReceiptLines>
                {data.costAndTimingFactors.map((cf) => (
                  <ReceiptLine key={cf.factor} price="Scope">
                    <span className="font-bold block text-ink">{cf.factor}</span>
                    <span className="text-xs text-ink-soft font-hand block">{cf.explanation}</span>
                  </ReceiptLine>
                ))}
              </ReceiptLines>
              <ReceiptTotal label="Quote" circled="blue">
                Written upfront
              </ReceiptTotal>
            </Receipt>
          </div>
        </div>
      </section>

      {/* 4. Relevant Client Projects */}
      {relevantProjects.length > 0 && (
        <section className="px-3 sm:px-6 py-8">
          <div className="mx-auto max-w-6xl space-y-6">
            <h2 className="font-script text-3xl sm:text-4xl font-bold text-ink px-1">
              Related shipped projects
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relevantProjects.map((proj) => (
                <Polaroid key={proj.id} tape="top" className="w-full max-w-none" seed={`rel-${proj.id}`}>
                  <button
                    type="button"
                    onClick={() => setModalImage({ src: proj.image, alt: proj.name })}
                    className="block w-full cursor-zoom-in"
                  >
                    <PolaroidImage className="aspect-[16/10]">
                      <img src={proj.image} alt={proj.name} loading="lazy" />
                    </PolaroidImage>
                  </button>
                  <PolaroidCaption className="flex-col items-start gap-1 text-left w-full">
                    <span className="font-script text-2xl font-bold text-ink">{proj.name}</span>
                    <span className="text-xs font-hand text-ink-soft">{proj.tagline}</span>
                    <Link to={`/portfolio/${proj.slug}`} className="text-xs font-bold text-link underline mt-1">
                      Read case study →
                    </Link>
                  </PolaroidCaption>
                </Polaroid>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Service FAQs */}
      <section className="px-3 sm:px-6 py-8">
        <div className="mx-auto max-w-4xl">
          <Paper stock="paper" rules="ruled" tape="top" seed={`svc-faq-${data.slug}`} className="p-5 sm:p-8 sm:ps-14">
            <h2 className="font-script text-3xl font-bold text-ink mb-4">
              {data.name} FAQs
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {data.faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="font-bold text-left text-ink">{f.question}</AccordionTrigger>
                  <AccordionContent className="text-ink-soft">{f.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Paper>
        </div>
      </section>

      <FinalCtaSection />

      <ImageModal
        isOpen={!!modalImage}
        onClose={() => setModalImage(null)}
        imageSrc={modalImage?.src || ""}
        imageAlt={modalImage?.alt || ""}
      />
    </div>
  );
};

export default ServiceDetailPage;
