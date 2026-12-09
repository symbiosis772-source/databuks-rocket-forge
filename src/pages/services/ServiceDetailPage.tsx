import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { servicesData, ServicePageData } from "@/data/servicesData";
import { portfolioProjects } from "@/data/portfolioData";
import { siteConfig } from "@/config/siteConfig";
import { ImageModal } from "@/components/ui/ImageModal";
import { ServiceExplanatoryVisual } from "@/components/services/ServiceExplanatoryVisual";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { RevealGroup, SpotlightCard } from "@/components/motion/MotionPrimitives";
import {
  ArrowRight,
  CheckCircle2,
  Check,
  AlertCircle,
  Clock,
  ZoomIn,
  MessageSquare,
} from "lucide-react";

interface ServiceDetailPageProps {
  forcedSlug?: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ forcedSlug }) => {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  const slug = forcedSlug || serviceSlug || "website-development";
  const data: ServicePageData = servicesData[slug] || servicesData["website-development"];

  const [modalImage, setModalImage] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const relevantProjects = portfolioProjects.filter((p) =>
    data.caseStudySlugs.includes(p.slug)
  );

  return (
    <>
      <Helmet>
        <title>{`${data.name} — DataBuks Software Services`}</title>
        <meta name="description" content={data.heroSubtitle} />
        <link rel="canonical" href={`https://databuks.org/services/${data.slug}`} />
      </Helmet>

      <main className="min-h-screen bg-[#F8EDE4] dark:bg-[#1C1117] text-[#2B191F] dark:text-[#FFF1E8] transition-colors duration-200">
        {/* 1. Service Hero */}
        <section className="bg-[#F2E2D6] dark:bg-[#24141C] border-b border-[#DFCBC5] dark:border-[#65404D] py-16 md:py-20 transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] text-[#2B191F] dark:text-[#FFF1E8] text-xs font-semibold">
                <Link to="/services" className="text-[#74243D] dark:text-[#EFBAC6] hover:underline">
                  Services
                </Link>
                <span className="text-[#665057] dark:text-[#D3B9BF]">/</span>
                <span>{data.name}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#74243D] dark:text-[#FFF1E8] font-heading">
                {data.heroHeadline}
              </h1>

              <p className="text-base sm:text-[17px] text-[#665057] dark:text-[#D3B9BF] leading-relaxed">
                {data.heroSubtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4">
                <Link
                  to={`/contact?service=${data.slug}`}
                  className="btn-primary px-6 py-3.5 text-sm group"
                >
                  <span>Discuss Your {data.name}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                </Link>
                <a
                  href={`${siteConfig.brand.whatsappUrl}%20regarding%20${encodeURIComponent(data.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-6 py-3.5 text-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </RevealGroup>
          </div>
        </section>

        {/* Dedicated AI Solutions Hub Banner */}
        {slug === "ai-agents" && (
          <section className="bg-[#FFFAF6] dark:bg-[#2C1721] border-b border-[#DFCBC5] dark:border-[#65404D] py-6 transition-colors duration-200">
            <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
              <div className="p-5 sm:p-6 rounded-2xl bg-[#F2E2D6] dark:bg-[#24141C] border border-[#DFCBC5] dark:border-[#65404D] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6]">
                    <span className="w-2 h-2 rounded-full bg-[#74243D] dark:bg-[#EFBAC6]" />
                    <span>Dedicated AI Solutions Hub</span>
                  </div>
                  <p className="text-sm text-[#2B191F] dark:text-[#D3B9BF] leading-relaxed">
                    Explore our filterable catalogue of AI solution examples—including knowledge assistants, customer triage agents, and document intake workflows.
                  </p>
                </div>
                <Link to="/ai-solutions" className="btn-primary px-5 py-2.5 text-xs shrink-0 group">
                  <span>Explore AI Solutions</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Explanatory Visual */}
        <section className="py-12 md:py-16 bg-[#F8EDE4] dark:bg-[#1C1117] border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] mb-2 block">
                How It Works
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                How this works in practice.
              </h2>
              <p className="text-sm md:text-base text-[#665057] dark:text-[#D3B9BF] mt-2 leading-relaxed">
                A clear look at the interfaces and connected flows we design for this service.
              </p>
            </div>

            <ServiceExplanatoryVisual slug={data.slug} />
          </div>
        </section>

        {/* 2. Who This Is For */}
        <section className="py-14 md:py-18 bg-[#F2E2D6] dark:bg-[#24141C] border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] mb-2 block">
                Target Fit
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                Who this is for.
              </h2>
              <p className="text-sm md:text-base text-[#665057] dark:text-[#D3B9BF] mt-2 leading-relaxed">
                {data.whoIsThisFor.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.whoIsThisFor.points.map((pt) => (
                <div
                  key={pt.title}
                  className="bg-[#FFFAF6] dark:bg-[#2C1721] p-6 rounded-2xl border border-[#DFCBC5] dark:border-[#65404D] shadow-card"
                >
                  <h3 className="text-base font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                    {pt.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#665057] dark:text-[#D3B9BF] mt-2 leading-relaxed">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Problems Solved */}
        <section className="py-14 md:py-18 bg-[#F8EDE4] dark:bg-[#1C1117] border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] mb-2 block">
                Bottlenecks Addressed
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                Problems this service helps solve.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.problemsSolved.map((prob) => (
                <div
                  key={prob.title}
                  className="bg-[#FFFAF6] dark:bg-[#2C1721] p-6 rounded-2xl border border-[#DFCBC5] dark:border-[#65404D] flex items-start gap-4 shadow-subtle"
                >
                  <AlertCircle className="w-5 h-5 text-[#74243D] dark:text-[#EFBAC6] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-bold text-[#2B191F] dark:text-[#FFF1E8]">
                      {prob.title}
                    </h3>
                    <p className="text-xs md:text-sm text-[#665057] dark:text-[#D3B9BF] mt-1.5 leading-relaxed">
                      {prob.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. What We Can Build */}
        <section className="py-14 md:py-18 bg-[#F2E2D6] dark:bg-[#24141C] border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] mb-2 block">
                Solutions We Build
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                What we can build for you.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.whatWeCanBuild.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#FFFAF6] dark:bg-[#2C1721] p-6 sm:p-7 rounded-2xl border border-[#DFCBC5] dark:border-[#65404D] shadow-card space-y-4"
                >
                  <div>
                    <h3 className="text-lg font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-[#665057] dark:text-[#D3B9BF] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#DFCBC5] dark:border-[#65404D]">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#2B191F] dark:text-[#FFF1E8] block mb-2">
                      Included aspects:
                    </span>
                    <ul className="space-y-1.5">
                      {item.items.map((it, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs md:text-sm text-[#2B191F] dark:text-[#FFF1E8]">
                          <CheckCircle2 className="w-4 h-4 text-[#74243D] dark:text-[#EFBAC6] shrink-0" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Deliverables */}
        <section className="py-14 md:py-18 bg-[#F8EDE4] dark:bg-[#1C1117] border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="bg-[#FFFAF6] dark:bg-[#2C1721] rounded-2xl p-6 sm:p-8 border border-[#DFCBC5] dark:border-[#65404D] shadow-card">
              <div className="max-w-2xl mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] block mb-1">
                  Handover Package
                </span>
                <h2 className="text-2xl font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                  Typical project deliverables.
                </h2>
                <p className="text-xs md:text-sm text-[#665057] dark:text-[#D3B9BF] mt-1">
                  What you receive upon final deployment and milestone completion.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.typicalDeliverables.map((deliv, idx) => (
                  <div key={idx} className="bg-[#F8EDE4] dark:bg-[#24141C] p-4 rounded-xl border border-[#DFCBC5] dark:border-[#65404D] flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#74243D] dark:text-[#EFBAC6] shrink-0 mt-0.5" />
                    <span className="text-xs md:text-sm text-[#2B191F] dark:text-[#FFF1E8] font-medium leading-relaxed">
                      {deliv}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Related Work */}
        {relevantProjects.length > 0 && (
          <section className="py-14 md:py-18 bg-[#F2E2D6] dark:bg-[#24141C] border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
            <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
              <div className="max-w-2xl mb-10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] mb-2 block">
                  Selected Projects
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                  Related client work.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relevantProjects.map((proj) => (
                  <SpotlightCard
                    key={proj.slug}
                    className="bg-[#FFFAF6] dark:bg-[#2C1721] rounded-2xl border border-[#DFCBC5] dark:border-[#65404D] shadow-card flex flex-col justify-between group"
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        <div className="bg-[#F2E2D6] dark:bg-[#24141C] p-3 border-b border-[#DFCBC5] dark:border-[#65404D] relative">
                          <div className="relative rounded-lg overflow-hidden">
                            <img
                              src={proj.image}
                              alt={proj.name}
                              className="w-full h-44 object-cover object-top transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-[1.02]"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setModalImage({
                                  src: proj.image,
                                  alt: proj.name,
                                  caption: proj.name,
                                })
                              }
                              className="absolute inset-0 bg-[#2B191F]/60 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
                            >
                              <span className="bg-[#74243D] text-white px-2.5 py-1 rounded text-xs inline-flex items-center gap-1 shadow">
                                <ZoomIn className="w-3 h-3" /> Enlarge
                              </span>
                            </button>
                          </div>
                        </div>
                        <div className="p-5">
                          <span className="text-[11px] font-semibold text-[#74243D] dark:text-[#EFBAC6] uppercase">
                            {proj.industry}
                          </span>
                          <h3 className="text-lg font-bold text-[#2B191F] dark:text-[#FFF1E8] font-heading mt-0.5">
                            {proj.name}
                          </h3>
                          <p className="text-xs text-[#665057] dark:text-[#D3B9BF] mt-2 leading-relaxed">
                            {proj.shortSummary}
                          </p>
                        </div>
                      </div>
                      <div className="p-5 pt-0">
                        <Link
                          to={`/portfolio/${proj.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#74243D] dark:text-[#FFF1E8] hover:underline focus-ring rounded"
                        >
                          <span>View case study</span>
                          <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-[3px]" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 7. Process & Dependencies */}
        <section className="py-14 md:py-18 bg-[#F8EDE4] dark:bg-[#1C1117] border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] mb-2 block">
                Execution
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                Process and dependencies.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {data.processAndDependencies.steps.map((st) => (
                <div key={st.number} className="bg-[#FFFAF6] dark:bg-[#2C1721] p-5 rounded-xl border border-[#DFCBC5] dark:border-[#65404D] shadow-subtle">
                  <span className="text-xl font-bold font-mono text-[#74243D] dark:text-[#EFBAC6]">
                    {st.number}
                  </span>
                  <h3 className="text-base font-bold text-[#2B191F] dark:text-[#FFF1E8] mt-1">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#665057] dark:text-[#D3B9BF] mt-2 leading-relaxed">
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#FFFAF6] dark:bg-[#2C1721] border border-[#DFCBC5] dark:border-[#65404D] rounded-xl p-5 shadow-subtle">
              <span className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#FFF1E8] block mb-2">
                What we need from your team to proceed smoothly:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {data.processAndDependencies.dependencies.map((dep, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#2B191F] dark:text-[#FFF1E8]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#74243D] dark:bg-[#EFBAC6] mt-1.5 shrink-0" />
                    <span>{dep}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Cost and Timing */}
        <section className="py-14 md:py-18 bg-[#F2E2D6] dark:bg-[#24141C] border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] mb-2 block">
                Scope Variables
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                What affects cost and timing.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.costAndTimingFactors.map((f, idx) => (
                <div key={idx} className="bg-[#FFFAF6] dark:bg-[#2C1721] p-5 rounded-xl border border-[#DFCBC5] dark:border-[#65404D] shadow-subtle">
                  <h3 className="text-sm font-bold text-[#74243D] dark:text-[#FFF1E8] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#74243D] dark:text-[#EFBAC6]" />
                    <span>{f.factor}</span>
                  </h3>
                  <p className="text-xs md:text-sm text-[#665057] dark:text-[#D3B9BF] mt-2 leading-relaxed">
                    {f.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FAQs */}
        <section className="py-14 md:py-18 bg-[#F8EDE4] dark:bg-[#1C1117] border-b border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#74243D] dark:text-[#EFBAC6] mb-2 block">
                Questions Answered
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#74243D] dark:text-[#FFF1E8] font-heading">
                {data.name} FAQs.
              </h2>
            </div>

            <div className="max-w-3xl">
              <Accordion type="single" collapsible className="space-y-3">
                {data.faqs.map((faq, idx) => (
                  <AccordionItem
                    key={idx}
                    value={`faq-${idx}`}
                    className="border border-[#DFCBC5] dark:border-[#65404D] rounded-xl px-5 bg-[#FFFAF6] dark:bg-[#2C1721] data-[state=open]:border-[#74243D] dark:data-[state=open]:border-[#EFBAC6] data-[state=open]:shadow-subtle transition-colors duration-200"
                  >
                    <AccordionTrigger className="text-left font-semibold text-sm md:text-base text-[#2B191F] dark:text-[#FFF1E8] py-3.5 hover:no-underline hover:text-[#74243D] dark:hover:text-[#FFF1E8]">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-xs md:text-sm text-[#665057] dark:text-[#D3B9BF] leading-relaxed pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* 10. CTA */}
        <section className="bg-[#F2E2D6] dark:bg-[#24141C] text-[#2B191F] dark:text-[#FFF1E8] py-14 md:py-16 border-t border-[#DFCBC5] dark:border-[#65404D] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 text-center max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#74243D] dark:text-[#FFF1E8]">
              Ready to discuss your {data.name.toLowerCase()}?
            </h2>
            <p className="text-[#665057] dark:text-[#D3B9BF] text-sm md:text-base mt-2.5 leading-relaxed">
              Tell us your requirements, and we’ll review the scope to provide a clear written estimate and milestone plan.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-6">
              <Link to={`/contact?service=${data.slug}`} className="w-full sm:w-auto btn-primary px-6 py-3.5 text-sm group">
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
              <Link to="/services" className="w-full sm:w-auto btn-secondary px-5 py-3.5 text-sm">
                View other services
              </Link>
            </div>
          </div>
        </section>
      </main>

      {modalImage && (
        <ImageModal
          isOpen={!!modalImage}
          onClose={() => setModalImage(null)}
          imageSrc={modalImage.src}
          imageAlt={modalImage.alt}
          caption={modalImage.caption}
        />
      )}
    </>
  );
};

export default ServiceDetailPage;
