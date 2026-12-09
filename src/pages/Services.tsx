import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Globe, Layers, Workflow, Bot, ArrowRight, CheckCircle2 } from "lucide-react";
import { RevealGroup, SpotlightCard } from "@/components/motion/MotionPrimitives";

export const Services: React.FC = () => {
  const services = [
    {
      title: "Website Development",
      slug: "website-development",
      path: "/services/website-development",
      icon: Globe,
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
        <title>Software & Website Services — DataBuks</title>
        <meta
          name="description"
          content="Explore custom website development, web applications, business automation and practical AI agents built by DataBuks for businesses and founders worldwide."
        />
        <link rel="canonical" href="https://databuks.org/services" />
      </Helmet>

      <main className="min-h-screen bg-[#FBF3EB] dark:bg-[#191214] text-[#302125] dark:text-[#FFF5EE] transition-colors duration-200">
        <section className="bg-[#F1E2D6] dark:bg-[#24191D] border-b border-[#DDC7C1] dark:border-[#50363F] py-16 md:py-20 transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
                Capabilities
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE] font-heading">
                Software development and business automation services.
              </h1>
              <p className="text-base sm:text-[17px] text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                From your first business website to custom operational software and automated workflows, we deliver practical software shaped around how your team works.
              </p>
            </RevealGroup>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-[#FBF3EB] dark:bg-[#191214] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 space-y-8">
            {services.map((s, index) => {
              const Icon = s.icon;
              return (
                <SpotlightCard
                  key={s.slug}
                  className="bg-[#FFFCF8] dark:bg-[#2D2025] rounded-2xl p-6 sm:p-8 md:p-10 border border-[#DDC7C1] dark:border-[#50363F] shadow-card"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] text-[#70283D] dark:text-[#F0D5C4] border border-[#C58F95]/50 dark:border-[#50363F] flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-mono text-[#705D60] dark:text-[#D1BDBF]">
                            Service 0{index + 1}
                          </span>
                          <h2 className="text-2xl font-bold text-[#70283D] dark:text-[#FFF5EE] font-heading">
                            {s.title}
                          </h2>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base font-semibold text-[#302125] dark:text-[#FFF5EE]">
                        {s.tagline}
                      </p>

                      <p className="text-sm sm:text-[15px] text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                        {s.description}
                      </p>

                      <div className="pt-2">
                        <Link
                          to={s.path}
                          className="btn-primary px-5 py-2.5 text-sm group"
                        >
                          <span>Explore {s.title}</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-5 bg-[#FBF3EB] dark:bg-[#24191D] p-6 rounded-xl border border-[#DDC7C1] dark:border-[#50363F]">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block mb-3">
                        Typical Deliverables:
                      </span>
                      <ul className="space-y-2.5">
                        {s.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-[#302125] dark:text-[#FFF5EE]">
                            <CheckCircle2 className="w-4 h-4 text-[#70283D] dark:text-[#D6A0AB] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        <section className="bg-[#F1E2D6] dark:bg-[#24191D] text-[#302125] dark:text-[#FFF5EE] py-14 md:py-16 border-t border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 text-center max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#70283D] dark:text-[#FFF5EE]">
              Have a project in mind?
            </h2>
            <p className="text-[#705D60] dark:text-[#D1BDBF] text-sm md:text-base mt-2.5 leading-relaxed">
              Tell us what you want to build or automate. We’ll discuss scope, provide a written estimate, and outline clear delivery milestones.
            </p>
            <div className="pt-6">
              <Link to="/contact" className="btn-primary px-6 py-3.5 text-sm group">
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Services;
