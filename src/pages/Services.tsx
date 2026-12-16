import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Globe, Layers, Workflow, Bot, ArrowRight, CheckCircle2 } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import {
  WebsiteServiceIllustration,
  AppServiceIllustration,
  AutomationServiceIllustration,
  AiServiceIllustration,
} from "@/components/illustrations/ServiceIllustrations";

export const Services: React.FC = () => {
  const services = [
    {
      title: "Website Development",
      slug: "website-development",
      path: "/services/website-development",
      icon: Globe,
      renderVisual: () => <WebsiteServiceIllustration compact />,
      tagline: "Present your business clearly and give customers an easy way to enquire, book or buy.",
      description:
        "Fast, responsive business websites, B2B catalogues, and e-commerce storefronts designed for clarity across desktop and mobile devices.",
      deliverables: [
        "Responsive custom design",
        "Contact & WhatsApp enquiry capture",
        "On-page SEO & OpenGraph setup",
        "Full source code handover",
      ],
    },
    {
      title: "Apps & Custom Software",
      slug: "app-software-development",
      path: "/services/app-software-development",
      icon: Layers,
      renderVisual: () => <AppServiceIllustration compact />,
      tagline: "Build a product for your customers or a system that helps your team work better.",
      description:
        "Custom web applications, distributor portals, operations dashboards, and startup MVPs built with clear role-based permissions.",
      deliverables: [
        "Role-based access controls",
        "PostgreSQL database architecture",
        "Authentication & audit logs",
        "Deployment to cloud infrastructure",
      ],
    },
    {
      title: "Automation & Integrations",
      slug: "business-automation",
      path: "/services/business-automation",
      icon: Workflow,
      renderVisual: () => <AutomationServiceIllustration compact />,
      tagline: "Connect your tools and reduce repetitive steps across sales and operations.",
      description:
        "Automate lead capture, dispatch notifications, invoice delivery, and daily management reporting between your existing tools.",
      deliverables: [
        "Webhook & API integrations",
        "WhatsApp Business API notifications",
        "Automated executive digests",
        "Error handling and retry logic",
      ],
    },
    {
      title: "AI Agents & RAG Systems",
      slug: "ai-agents",
      path: "/services/ai-agents",
      icon: Bot,
      renderVisual: () => <AiServiceIllustration compact />,
      tagline: "Add useful AI capabilities to your business workflows, with clear boundaries and human handover.",
      description:
        "Practical knowledge assistants, document parsers, and intelligent enquiry qualification systems built with clear sourcing and human escalation.",
      deliverables: [
        "Retrieval-Augmented Generation (RAG)",
        "Document and invoice extraction",
        "Smooth human escalation paths",
        "API usage & spend controls",
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Software &amp; Website Services — DataBuks</title>
        <meta
          name="description"
          content="Explore custom website development, web applications, business automation and practical AI agents built by DataBuks for businesses worldwide."
        />
        <link rel="canonical" href="https://databuks.org/services" />
      </Helmet>

      <main className="min-h-screen bg-[#FAFAFC] text-[#0F172A]">
        <section className="bg-gradient-to-b from-white to-[#EFF6FF]/45 border-b border-[#E4E4E7] py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] text-xs font-bold uppercase tracking-wider">
                Capabilities
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A]">
                Software development and business automation services.
              </h1>
              <p className="text-base sm:text-[17px] text-[#475569] leading-relaxed">
                From your first business website to custom operational software and automated workflows, we deliver practical software shaped around how your team works.
              </p>
            </RevealGroup>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 space-y-6">
            {services.map((s, index) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.slug}
                  className="card-interactive p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] border border-[#DBEAFE] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="text-xs font-mono text-[#475569]">
                            Service 0{index + 1}
                          </span>
                          <h2 className="text-2xl font-bold text-[#0F172A]">
                            <Link to={s.path} className="hover:text-[#2563EB] focus-ring rounded">
                              {s.title}
                            </Link>
                          </h2>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base font-semibold text-[#0F172A]">
                        {s.tagline}
                      </p>

                      <p className="text-sm text-[#475569] leading-relaxed">
                        {s.description}
                      </p>

                      <div className="pt-2">
                        <Link to={s.path} className="btn-primary px-5 py-2.5 text-sm group">
                          <span>Explore {s.title}</span>
                          <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-4 bg-[#FAFAFC] p-5 rounded-xl border border-[#E4E4E7]">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] block mb-3">
                        Typical Deliverables
                      </span>
                      <ul className="space-y-2.5 text-sm text-[#0F172A]">
                        {s.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-3">{s.renderVisual()}</div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
};

export default Services;
