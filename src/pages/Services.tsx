import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Globe, Layers, Workflow, Bot, ArrowRight, CheckCircle2 } from "lucide-react";
import { RevealGroup } from "@/components/motion/MotionPrimitives";
import imgWebsites from "@/assets/services/service-websites.webp";
import imgApps from "@/assets/services/service-apps.webp";
import imgAutomation from "@/assets/services/service-automation.webp";
import imgAi from "@/assets/services/service-ai.webp";

export const Services: React.FC = () => {
  const services = [
    {
      title: "Website Development",
      slug: "website-development",
      path: "/services/website-development",
      icon: Globe,
      image: imgWebsites,
      imageAlt: "Coordinated desktop browser and mobile layout resting on a pale cool-blue studio surface",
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
      image: imgApps,
      imageAlt: "Modular custom application dashboard and sidebar panels resting on a pale cool-blue studio surface",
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
      image: imgAutomation,
      imageAlt: "Connected workflow stages linked across a pale cool-blue studio surface",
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
      image: imgAi,
      imageAlt: "Approved business documents linked to a structured answer card on a pale cool-blue studio surface",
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

      <main className="min-h-screen bg-[#FAF8F3] dark:bg-[#14182A] text-[#202640] dark:text-[#FAF8F3] transition-colors duration-200">
        <section className="bg-[#FFFFFF] dark:bg-[#1E253C] border-b border-[#D6DDEA] dark:border-[#313C59] py-16 md:py-20 transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#3D429D] dark:text-[#C8CBFF] block">
                Capabilities
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#202640] dark:text-[#FAF8F3] font-heading">
                Software development and business automation services.
              </h1>
              <p className="text-base sm:text-[17px] text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
                From your first business website to custom operational software and automated workflows, we deliver practical software shaped around how your team works.
              </p>
            </RevealGroup>
          </div>
        </section>

        {/* Four Large Editorial Rows with Fine Dividers & Right-Aligned Visuals */}
        <section className="py-12 md:py-16 bg-[#FAF8F3] dark:bg-[#14182A] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
            <div className="border-y border-[#D6DDEA] dark:border-[#313C59] divide-y divide-[#D6DDEA] dark:divide-[#313C59]">
              {services.map((s, index) => {
                const Icon = s.icon;
                return (
                  <article
                    key={s.slug}
                    className="group relative py-10 md:py-12 -mx-3 sm:-mx-5 px-3 sm:px-5 rounded-2xl transition-colors duration-200 hover:bg-[#FFFFFF] focus-within:bg-[#FFFFFF] dark:hover:bg-[#1E253C] dark:focus-within:bg-[#1E253C]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      <div className="lg:col-span-5 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-[#FAF8F3] dark:bg-[#14182A] text-[#3D429D] dark:text-[#C8CBFF] border border-[#D6DDEA] dark:border-[#313C59] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div>
                            <span className="text-xs font-mono text-[#505B72] dark:text-[#B8C3DC]">
                              Service 0{index + 1}
                            </span>
                            <h2 className="text-2xl font-bold text-[#202640] dark:text-[#FAF8F3] font-heading">
                              <Link to={s.path} className="hover:text-[#3D429D] dark:hover:text-[#C8CBFF] focus-ring rounded">
                                {s.title}
                              </Link>
                            </h2>
                          </div>
                        </div>

                        <p className="text-sm sm:text-base font-semibold text-[#202640] dark:text-[#FAF8F3]">
                          {s.tagline}
                        </p>

                        <p className="text-sm sm:text-[15px] text-[#505B72] dark:text-[#B8C3DC] leading-relaxed">
                          {s.description}
                        </p>

                        <div className="pt-2">
                          <Link
                            to={s.path}
                            className="btn-primary px-5 py-2.5 text-sm inline-flex items-center gap-2"
                          >
                            <span>Explore {s.title}</span>
                            <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>

                      <div className="lg:col-span-4 bg-[#FFFFFF] dark:bg-[#1E253C] group-hover:bg-[#FAF8F3] dark:group-hover:bg-[#14182A] p-5 sm:p-6 rounded-xl border border-[#D6DDEA] dark:border-[#313C59] transition-colors duration-200">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#3D429D] dark:text-[#C8CBFF] block mb-3">
                          Typical Deliverables:
                        </span>
                        <ul className="space-y-2.5">
                          {s.deliverables.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-[#202640] dark:text-[#FAF8F3]">
                              <CheckCircle2 className="w-4 h-4 text-[#3D429D] dark:text-[#C8CBFF] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-3">
                        <div className="rounded-xl overflow-hidden border border-[#D6DDEA] dark:border-[#313C59] bg-[#E4EFFA] dark:bg-[#1E253C]">
                          <img
                            src={s.image}
                            alt={s.imageAlt}
                            width="960"
                            height="600"
                            loading="lazy"
                            className="w-full h-auto aspect-[16/10] object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#FFFFFF] dark:bg-[#1E253C] text-[#202640] dark:text-[#FAF8F3] py-14 md:py-16 border-t border-[#D6DDEA] dark:border-[#313C59] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 text-center max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#202640] dark:text-[#FAF8F3]">
              Have a project in mind?
            </h2>
            <p className="text-[#505B72] dark:text-[#B8C3DC] text-sm md:text-base mt-2.5 leading-relaxed">
              Tell us what you want to build or automate. We’ll discuss scope, provide a written estimate, and outline clear delivery milestones.
            </p>
            <div className="pt-6">
              <Link to="/contact" className="btn-primary px-6 py-3.5 text-sm group">
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 btn-arrow-shift" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Services;
