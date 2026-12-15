"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Globe,
  TrendingUp,
  Search,
  Database,
  Workflow,
  ChevronLeft,
  ChevronRight,
  Phone,
  Calendar,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { enterpriseServices } from "@/data/services";
import { industriesData } from "@/data/industries";
import { insightsData } from "@/data/insights";
import { caseStudies } from "@/data/projects";
import { useChat } from "@/context/ChatContext";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  BarChart3,
  Bot,
  Globe,
  TrendingUp,
  Search,
  Sparkles: Search,
  Database,
  Workflow,
};

const AnimatedNumber: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const numeric = parseInt(value, 10);
  const isNum = !Number.isNaN(numeric);
  const [display, setDisplay] = useState(isNum ? 0 : value);

  useEffect(() => {
    if (!inView || !isNum) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(numeric / 20));
    const timer = setInterval(() => {
      current += step;
      if (current >= numeric) {
        setDisplay(numeric);
        clearInterval(timer);
      } else {
        setDisplay(current);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [inView, isNum, numeric]);

  return (
    <span ref={ref}>
      {display}
    </span>
  );
};

export const HomeSections: React.FC = () => {
  const { openChat } = useChat();
  const featuredStudies = caseStudies.filter((c) => c.featured);
  const [studyIdx, setStudyIdx] = useState(0);
  const activeStudy = featuredStudies[studyIdx] || featuredStudies[0];

  return (
    <>
      {/* 2. Purpose / Mission Statement Block */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071226] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
              Our Purpose
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44] dark:text-white">
              Clear software engineering, accountable to real operations.
            </h2>
          </div>
          <blockquote className="lg:col-span-8 p-7 sm:p-10 rounded-2xl bg-[#F4F6FA] dark:bg-[#0E1D3B] border-l-4 border-[#007CC3] space-y-4">
            <p className="text-xl sm:text-2xl font-medium text-[#0A1F44] dark:text-slate-100 leading-relaxed">
              &ldquo;Technology creates durable value only when teams understand what it does, trust the underlying data, and own the platform cleanly after launch.&rdquo;
            </p>
            <footer className="text-sm font-semibold text-[#475569] dark:text-[#38BDF8]">
              — DataBuks Engineering Practice, Nagpur & Worldwide
            </footer>
          </blockquote>
        </div>
      </section>

      {/* 3. Verified Factual Counters Block */}
      <section className="py-14 bg-[#0A1F44] text-white border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                Studio Snapshot (Verified Scope)
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                Focused engineering, built on documented facts.
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1"
            >
              <span>Inspect published work</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.factualStudioHighlights.map((item) => (
              <div
                key={item.label}
                className="p-6 rounded-xl bg-[#122B5B]/70 border border-white/10 space-y-2"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-[#38BDF8]">
                  <AnimatedNumber value={item.value} />
                </div>
                <div className="text-base font-bold text-white">{item.label}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Grid */}
      <section className="py-16 lg:py-24 bg-[#F4F6FA] dark:bg-[#0A1F44] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Enterprise-disciplined engineering across 7 practices.
              </h2>
              <p className="text-[#475569] dark:text-slate-300">
                From relational analytics and cloud pipelines to Answer Engine Optimization (AEO) and custom operational software.
              </p>
            </div>
            <Link href="/services" className="btn-navy text-sm shrink-0">
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enterpriseServices.map((svc, i) => {
              const Icon = SERVICE_ICONS[svc.iconName] || Globe;
              return (
                <motion.article
                  key={svc.slug}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: Math.min(i * 0.05, 0.25) }}
                  className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#071226] border border-[#E2E8F0] dark:border-[#1E3A6D] hover:border-[#007CC3] dark:hover:border-[#38BDF8] shadow-card flex flex-col transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="relative h-44 overflow-hidden bg-[#0A1F44]">
                    <img
                      src={svc.image}
                      alt={svc.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 w-10 h-10 rounded-lg bg-[#007CC3] text-white flex items-center justify-center shadow">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold group-hover:text-[#007CC3] dark:group-hover:text-[#38BDF8] transition-colors">
                        {svc.name}
                      </h3>
                      <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                        {svc.heroSummary}
                      </p>
                    </div>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#007CC3] dark:text-[#38BDF8] group-hover:gap-2.5 transition-all"
                    >
                      <span>Explore practice</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Industries We Serve */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071226] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                Industries
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Sector-tested architecture across operations & commerce.
              </h2>
            </div>
            <Link href="/industries" className="btn-outline-navy text-sm shrink-0">
              <span>All Industries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesData.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries#${ind.slug}`}
                className="group relative h-64 rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D] block"
              >
                <img
                  src={ind.image}
                  alt={ind.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051126]/95 via-[#0A1F44]/55 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
                  <h3 className="text-lg font-bold">{ind.name}</h3>
                  <p className="text-xs text-slate-200 line-clamp-2">{ind.headline}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#38BDF8] pt-1">
                    <span>Explore solutions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Latest Insights / News Cards */}
      <section className="py-16 lg:py-24 bg-[#F4F6FA] dark:bg-[#0A1F44] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                Latest Insights
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Technical briefings on AEO, grounded AI & scalable portals.
              </h2>
            </div>
            <Link href="/insights" className="btn-outline-navy text-sm shrink-0">
              <span>Read All Briefings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {insightsData.map((art) => (
              <Link
                key={art.slug}
                href={`/insights/${art.slug}`}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-[#071226] border border-[#E2E8F0] dark:border-[#1E3A6D] hover:border-[#007CC3] shadow-card flex flex-col transition-all"
              >
                <div className="h-40 overflow-hidden bg-[#0A1F44]">
                  <img
                    src={art.image}
                    alt={art.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#007CC3] dark:text-[#38BDF8]">
                      <span>{art.tag}</span>
                      <span className="text-[#64748B] dark:text-slate-400">{art.date}</span>
                    </div>
                    <h3 className="text-base font-bold group-hover:text-[#007CC3] dark:group-hover:text-[#38BDF8] line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#475569] dark:text-slate-300 line-clamp-3">
                      {art.excerpt}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#007CC3] dark:text-[#38BDF8] inline-flex items-center gap-1">
                    <span>Read briefing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Featured Case Studies Slider */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071226] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                Featured Case Studies
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Verified client platforms delivered by DataBuks.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous case study"
                onClick={() =>
                  setStudyIdx((prev) => (prev - 1 + featuredStudies.length) % featuredStudies.length)
                }
                className="p-2.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E3A6D] hover:border-[#007CC3] transition-colors focus-ring"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next case study"
                onClick={() => setStudyIdx((prev) => (prev + 1) % featuredStudies.length)}
                className="p-2.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E3A6D] hover:border-[#007CC3] transition-colors focus-ring"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {activeStudy && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] p-6 sm:p-8 shadow-card">
              <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D] bg-white">
                <img
                  src={activeStudy.image}
                  alt={activeStudy.name}
                  className="w-full h-72 sm:h-80 object-cover object-top"
                />
              </div>
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#007CC3]/15 text-[#007CC3] dark:text-[#38BDF8]">
                    {activeStudy.category}
                  </span>
                  <span className="text-xs font-medium text-[#475569] dark:text-slate-300">
                    {activeStudy.industry}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold">{activeStudy.name}</h3>
                <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                  {activeStudy.shortSummary}
                </p>

                <div className="p-4 rounded-xl bg-white dark:bg-[#071226] border border-[#E2E8F0] dark:border-[#1E3A6D] text-xs sm:text-sm space-y-1">
                  <span className="font-bold text-[#007CC3] dark:text-[#38BDF8] block uppercase tracking-wider text-[11px]">
                    Delivered Outcome
                  </span>
                  <p>{activeStudy.factualOutcome}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link href={`/case-studies/${activeStudy.slug}`} className="btn-navy text-sm py-2.5 px-5">
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {activeStudy.liveUrl && (
                    <a
                      href={activeStudy.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-navy text-sm py-2.5 px-5"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. Shipped Platforms Marquee & Client Delivery Commitments */}
      <section className="py-16 bg-[#F4F6FA] dark:bg-[#0A1F44] border-b border-[#E2E8F0] dark:border-[#1E3A6D] overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
              Verified Client Deliveries & Trust Model
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Built directly by engineers — verified across real deployments.
            </h2>
          </div>

          <div className="relative w-full overflow-hidden py-3 border-y border-[#E2E8F0] dark:border-[#1E3A6D]">
            <div className="animate-marquee gap-6 items-center">
              {[...caseStudies, ...caseStudies].map((cs, i) => (
                <Link
                  key={`${cs.id}-${i}`}
                  href={`/case-studies/${cs.slug}`}
                  className="px-5 py-2.5 rounded-lg bg-white dark:bg-[#071226] border border-[#E2E8F0] dark:border-[#1E3A6D] text-sm font-bold text-[#0A1F44] dark:text-slate-200 hover:border-[#007CC3] transition-colors shrink-0"
                >
                  {cs.name} <span className="text-xs font-normal text-[#64748B]">• {cs.industry}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteConfig.workingPrinciples.map((wp) => (
              <div
                key={wp.title}
                className="p-5 rounded-xl bg-white dark:bg-[#071226] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-2 shadow-card"
              >
                <div className="inline-flex items-center gap-2 text-sm font-bold text-[#007CC3] dark:text-[#38BDF8]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{wp.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {wp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Our Process Timeline */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071226] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
              How We Deliver
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold">Our Process</h2>
            <p className="text-[#475569] dark:text-slate-300">
              A clear five-phase delivery discipline designed for predictable enterprise execution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {siteConfig.processSteps.map((st, idx) => (
              <div
                key={st.step}
                className="relative p-6 rounded-2xl bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono px-2.5 py-1 rounded bg-[#0A1F44] text-white dark:bg-[#007CC3]">
                    {st.step}
                  </span>
                  {idx < siteConfig.processSteps.length - 1 && (
                    <ArrowRight className="hidden lg:block w-4 h-4 text-[#007CC3]" />
                  )}
                </div>
                <h3 className="text-lg font-bold">{st.title}</h3>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final CTA Banner */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-[#0A1F44] via-[#122B5B] to-[#007CC3] text-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold">Have more questions?</h2>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Discuss your data pipeline, web platform, AI workflow, or AEO strategy directly with the engineering team building it.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link href="/contact" className="btn-warm px-6 py-3.5 text-sm sm:text-base">
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light px-6 py-3.5 text-sm sm:text-base"
            >
              <Calendar className="w-4 h-4 text-[#38BDF8]" />
              <span>Book a Call</span>
            </a>
            <button
              type="button"
              onClick={() => openChat()}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              <span>Ask Databuks AI</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
