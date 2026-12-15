import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Layers, HelpCircle } from "lucide-react";
import { enterpriseServices } from "@/data/services";
import { caseStudies } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { JsonLd } from "@/components/seo/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return enterpriseServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const svc = enterpriseServices.find((s) => s.slug === slug);
  if (!svc) return { title: "Service Not Found" };

  return {
    title: svc.name,
    description: svc.heroSummary,
    alternates: { canonical: `/services/${svc.slug}` },
    openGraph: {
      title: `${svc.name} | Databuks`,
      description: svc.heroSummary,
      images: [{ url: svc.image }],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const svc = enterpriseServices.find((s) => s.slug === slug);
  if (!svc) notFound();

  const relatedStudy =
    caseStudies.find((c) => c.slug === svc.relatedCaseStudySlug) || caseStudies[0];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.name,
    description: svc.overview,
    provider: {
      "@type": "Organization",
      name: siteConfig.brand.legalName,
      url: siteConfig.brand.websiteUrl,
    },
    areaServed: "Worldwide",
    url: `${siteConfig.brand.websiteUrl}/services/${svc.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: svc.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.brand.websiteUrl },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.brand.websiteUrl}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: svc.name,
        item: `${siteConfig.brand.websiteUrl}/services/${svc.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[serviceSchema, faqSchema, breadcrumbSchema]} />

      {/* 1. Hero Banner */}
      <section className="bg-[#0A1F44] text-white py-16 lg:py-24 border-b border-[#122B5B]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-white">Services</Link>
              <span>/</span>
              <span className="text-[#38BDF8]">{svc.shortName}</span>
            </nav>

            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">{svc.name}</h1>
            <p className="text-xl text-[#38BDF8] font-medium">{svc.heroHeadline}</p>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {svc.heroSummary}
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link href={`/contact?service=${svc.slug}`} className="btn-warm">
                <span>Discuss {svc.shortName}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
              >
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/15 shadow-enterprise bg-[#051126]">
            <img
              src={svc.image}
              alt={svc.imageAlt}
              className="w-full h-72 sm:h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Answer-First Overview & Key Offerings */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#071226] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
              Practice Overview
            </span>
            <h2 className="text-3xl font-bold">How {svc.shortName} Delivers Operational Value</h2>
            <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed">
              {svc.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {svc.keyOfferings.map((off, idx) => (
              <div
                key={off.title}
                className="p-6 rounded-2xl bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-2.5"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#007CC3] dark:text-[#38BDF8]">
                  <Layers className="w-4 h-4" />
                  <span>0{idx + 1}</span>
                </div>
                <h3 className="text-xl font-bold">{off.title}</h3>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {off.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Benefits & Related Case Study */}
      <section className="py-16 lg:py-20 bg-[#F4F6FA] dark:bg-[#0A1F44] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
              Engineering Outcomes
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">Key Benefits</h2>
            <ul className="space-y-3.5">
              {svc.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-[#071226] border border-[#E2E8F0] dark:border-[#1E3A6D]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#007CC3] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden bg-white dark:bg-[#071226] border border-[#E2E8F0] dark:border-[#1E3A6D] shadow-card">
            <div className="p-4 border-b border-[#E2E8F0] dark:border-[#1E3A6D] flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                Related Delivered Project
              </span>
              <span className="text-xs text-[#64748B]">{relatedStudy.industry}</span>
            </div>
            <img
              src={relatedStudy.image}
              alt={relatedStudy.name}
              className="w-full h-56 object-cover object-top"
            />
            <div className="p-6 space-y-3">
              <h3 className="text-xl font-bold">{relatedStudy.name}</h3>
              <p className="text-sm text-[#475569] dark:text-slate-300">{relatedStudy.shortSummary}</p>
              <Link
                href={`/case-studies/${relatedStudy.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#007CC3] dark:text-[#38BDF8] hover:underline pt-1"
              >
                <span>Inspect Full Case Study</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Process & FAQ Section */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#071226] border-b border-[#E2E8F0] dark:border-[#1E3A6D]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold">Standard 5-Stage Delivery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {siteConfig.processSteps.map((st) => (
                <div
                  key={st.step}
                  className="p-4 rounded-xl bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] space-y-1.5"
                >
                  <span className="text-xs font-mono font-bold text-[#007CC3] dark:text-[#38BDF8]">
                    {st.step}
                  </span>
                  <h3 className="font-bold text-base">{st.title}</h3>
                  <p className="text-xs text-[#475569] dark:text-slate-300">{st.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-[#007CC3]" />
              <span>Frequently Asked Questions</span>
            </h2>
            <div className="space-y-3">
              {svc.faqs.map((faq) => (
                <details
                  key={faq.question}
                  open
                  className="p-5 rounded-xl bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D]"
                >
                  <summary className="font-bold text-base cursor-pointer">{faq.question}</summary>
                  <p className="text-sm text-[#475569] dark:text-slate-300 mt-2.5 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="py-14 bg-[#0A1F44] text-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold">Ready to scope your {svc.shortName} initiative?</h2>
            <p className="text-sm text-slate-300">Share your objectives for a documented written estimate.</p>
          </div>
          <Link href={`/contact?service=${svc.slug}`} className="btn-warm shrink-0">
            <span>Schedule Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
