import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Bot,
  Cpu,
  Layers,
  ArrowDown,
  Shield,
  FileSearch,
  MessageSquare,
  HelpCircle,
} from "lucide-react";
import { aiSolutionsData, AiSolution, SolutionCategory } from "@/data/aiSolutionsData";
import { SolutionDetailModal } from "@/components/ai/SolutionDetailModal";
import { AiArchitectureDiagrams } from "@/components/animations/AiArchitectureDiagrams";
import { RevealGroup, SpotlightCard } from "@/components/motion/MotionPrimitives";
import { siteConfig } from "@/config/siteConfig";

export const AiSolutions: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | SolutionCategory>("All");
  const [activeModalSolution, setActiveModalSolution] = useState<AiSolution | null>(null);
  const lastFocusedButtonRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleCloseModal = () => {
    setActiveModalSolution(null);
    window.requestAnimationFrame(() => {
      lastFocusedButtonRef.current?.focus();
    });
  };

  const filteredSolutions =
    selectedCategory === "All"
      ? aiSolutionsData
      : aiSolutionsData.filter((item) => item.category === selectedCategory);

  const categories: Array<"All" | SolutionCategory> = [
    "All",
    "RAG & Knowledge",
    "AI Agents",
    "Automation",
  ];

  const scrollToCatalogue = () => {
    const el = document.getElementById("solutions-catalogue");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Helmet>
        <title>Custom AI Solutions & Workflow Automation — DataBuks</title>
        <meta
          name="description"
          content="Custom RAG knowledge assistants, AI agents, and connected workflow automations built for businesses and founders worldwide."
        />
        <link rel="canonical" href="https://databuks.org/ai-solutions" />
      </Helmet>

      <main className="min-h-screen bg-[#F5F2E9] dark:bg-[#0B1513] text-[#0B1513] dark:text-[#F5F2E9] transition-colors duration-200">
        {/* 1. HERO SECTION */}
        <section className="bg-[#EDE9DE] dark:bg-[#0E1B18] border-b border-[#D7DFD8] dark:border-[#2F4940] py-16 md:py-24 transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] text-[#146B58] dark:text-[#F5F2E9] text-xs font-semibold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#146B58] dark:bg-[#B3F5DA]" aria-hidden="true" />
                <span>Custom AI Development</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9] font-heading leading-[1.12]">
                AI systems built around your business knowledge and workflows.
              </h1>

              <p className="text-base sm:text-lg text-[#0B1513] dark:text-[#B1C7BE] leading-relaxed">
                We build retrieval-augmented generation systems, AI agents and connected automations that help teams find information, handle enquiries and complete defined business tasks.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  to="/contact?service=ai-solutions"
                  className="btn-primary px-6 py-3.5 text-sm group"
                >
                  <span>Discuss an AI Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                </Link>

                <button
                  type="button"
                  onClick={scrollToCatalogue}
                  className="btn-secondary px-6 py-3.5 text-sm"
                >
                  <span>Explore Solutions</span>
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </RevealGroup>

            {/* 3-Part Explanation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14 pt-10 border-t border-[#D7DFD8] dark:border-[#2F4940]">
              <div className="p-6 rounded-2xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] shadow-card space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#EDE9DE] dark:bg-[#0E1B18] border border-[#146B58]/50 dark:border-[#2F4940] flex items-center justify-center">
                  <Database className="w-5 h-5 text-[#146B58] dark:text-[#F5F2E9]" />
                </div>
                <h2 className="text-lg font-bold text-[#0B1513] dark:text-[#F5F2E9]">
                  RAG Systems
                </h2>
                <p className="text-sm text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                  Find relevant information in your approved documents and use it to support answers with references.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] shadow-card space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#EDE9DE] dark:bg-[#0E1B18] border border-[#146B58]/50 dark:border-[#2F4940] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#146B58] dark:text-[#F5F2E9]" />
                </div>
                <h2 className="text-lg font-bold text-[#0B1513] dark:text-[#F5F2E9]">
                  AI Agents
                </h2>
                <p className="text-sm text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                  Use business tools to carry out defined tasks within agreed permissions and human review points.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] shadow-card space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#EDE9DE] dark:bg-[#0E1B18] border border-[#146B58]/50 dark:border-[#2F4940] flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-[#146B58] dark:text-[#F5F2E9]" />
                </div>
                <h2 className="text-lg font-bold text-[#0B1513] dark:text-[#F5F2E9]">
                  Automation
                </h2>
                <p className="text-sm text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                  Move information between systems and trigger repeatable actions cleanly across your tools.
                </p>
              </div>
            </div>

            {/* Interactive Diagrams */}
            <div className="mt-12">
              <AiArchitectureDiagrams />
            </div>
          </div>
        </section>

        {/* 2. FILTERABLE SOLUTION CATALOGUE */}
        <section id="solutions-catalogue" className="py-16 md:py-24 bg-[#F5F2E9] dark:bg-[#0B1513] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#D7DFD8] dark:border-[#2F4940] pb-8">
              <div className="max-w-xl space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA] block">
                  Solution Catalogue
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9] font-heading">
                  Examples of solutions we can build.
                </h2>
                <p className="text-sm text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                  Illustrative solution examples tailored around your documents, workflows, and permissions—not ready-made products or live client demos.
                </p>
              </div>

              <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] shrink-0" role="tablist" aria-label="Filter solutions by category">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(cat)}
                      className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-200 focus-ring whitespace-nowrap ${
                        isActive
                          ? "text-[#F5F2E9] dark:text-[#0B1513]"
                          : "text-[#52605B] dark:text-[#B1C7BE] hover:text-[#146B58] dark:hover:text-[#F5F2E9]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="aiFilterIndicator"
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.2,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute inset-0 rounded-lg bg-[#0B1513] dark:bg-[#B3F5DA] shadow-subtle"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">
                        {cat}
                        <span className="ml-1.5 opacity-80">
                          ({cat === "All" ? aiSolutionsData.length : aiSolutionsData.filter((i) => i.category === cat).length})
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              key={selectedCategory}
              initial={prefersReducedMotion ? false : { opacity: 0.7 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredSolutions.map((solution) => (
                <SpotlightCard
                  key={solution.id}
                  className="p-6 rounded-2xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] shadow-card flex flex-col justify-between group"
                >
                  <div className="flex flex-col h-full justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EDE9DE] dark:bg-[#0B1513] border border-[#D7DFD8] dark:border-[#2F4940] text-[#146B58] dark:text-[#B3F5DA]">
                          {solution.category}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#0B1513] dark:text-[#F5F2E9] font-heading">
                        {solution.name}
                      </h3>

                      <div className="p-3 rounded-lg bg-[#F5F2E9] dark:bg-[#0B1513] border border-[#D7DFD8] dark:border-[#2F4940] text-xs text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                        <span className="font-semibold text-[#0B1513] dark:text-[#F5F2E9] block mb-0.5">
                          Problem:
                        </span>
                        {solution.problem}
                      </div>

                      <p className="text-xs text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                        {solution.shortExplanation}
                      </p>

                      <div className="pt-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#52605B] dark:text-[#B1C7BE] block mb-2">
                          Example flow:
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          {solution.steps.map((st, i) => (
                            <div
                              key={i}
                              className="text-[11px] px-2 py-1 rounded bg-[#F5F2E9] dark:bg-[#0B1513] border border-[#D7DFD8] dark:border-[#2F4940] text-[#0B1513] dark:text-[#F5F2E9] truncate"
                              title={st.name}
                            >
                              <span className="text-[#146B58] dark:text-[#B3F5DA] font-semibold mr-1">
                                {i + 1}.
                              </span>
                              {st.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-[#D7DFD8] dark:border-[#2F4940]">
                      <button
                        type="button"
                        onClick={(e) => {
                          lastFocusedButtonRef.current = e.currentTarget;
                          setActiveModalSolution(solution);
                        }}
                        className="w-full btn-secondary px-4 py-2.5 text-xs"
                      >
                        <span>Explore solution</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 3. DELIVERY APPROACH */}
        <section className="py-16 md:py-24 bg-[#EDE9DE] dark:bg-[#0E1B18] border-y border-[#D7DFD8] dark:border-[#2F4940] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA] block">
                How We Deliver
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9] font-heading">
                A clear four-stage delivery approach.
              </h2>
              <p className="text-sm md:text-base text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                Every system is scoped around defined data sources, clear permissions, and practical testing before deployment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  stage: "01",
                  title: "Understand the workflow",
                  desc: "Identify users, goals, approved data sources and boundaries.",
                },
                {
                  stage: "02",
                  title: "Build a focused prototype",
                  desc: "Test the approach against representative business questions or tasks.",
                },
                {
                  stage: "03",
                  title: "Evaluate and integrate",
                  desc: "Check retrieval quality, answer grounding, task behaviour and system connections.",
                },
                {
                  stage: "04",
                  title: "Deploy and improve",
                  desc: "Agree monitoring, maintenance, ownership and ongoing operating costs.",
                },
              ].map((item) => (
                <div
                  key={item.stage}
                  className="p-6 rounded-2xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] shadow-card space-y-3"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA]">
                    Stage {item.stage}
                  </span>
                  <h3 className="text-base font-bold text-[#0B1513] dark:text-[#F5F2E9]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. DESIGN CONSIDERATIONS */}
        <section className="py-16 md:py-24 bg-[#F5F2E9] dark:bg-[#0B1513] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#146B58] dark:text-[#B3F5DA] block">
                Project Considerations
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9] font-heading">
                Practical safeguards we plan for every project.
              </h2>
              <p className="text-sm md:text-base text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                Capabilities are configured according to each project's scope rather than applied blindly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Shield,
                  title: "Access permissions",
                  desc: "Ensure systems only retrieve files or trigger tools matching the signed-in user's role.",
                },
                {
                  icon: FileSearch,
                  title: "Source references",
                  desc: "Cite relevant company documents or manual sections where applicable so staff can verify quickly.",
                },
                {
                  icon: HelpCircle,
                  title: "When information is missing",
                  desc: "Instruct assistants to clearly say when approved documents do not contain an answer.",
                },
                {
                  icon: Bot,
                  title: "Human review & escalation",
                  desc: "Keep sensitive business decisions or uncertain cases routed to your team for review.",
                },
                {
                  icon: Layers,
                  title: "Logging & monitoring",
                  desc: "Track queries, retrieved sources, and workflow execution steps appropriate to your needs.",
                },
                {
                  icon: Cpu,
                  title: "Operating & model costs",
                  desc: "Plan API usage, vector hosting, and integration limits transparently before launch.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="p-6 rounded-2xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] shadow-card space-y-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#EDE9DE] dark:bg-[#0E1B18] border border-[#146B58]/50 dark:border-[#2F4940] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#146B58] dark:text-[#F5F2E9]" />
                    </div>
                    <h3 className="text-base font-bold text-[#0B1513] dark:text-[#F5F2E9]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. PRODUCTS LINK */}
        <section className="py-12 bg-[#EDE9DE] dark:bg-[#0E1B18] border-t border-[#D7DFD8] dark:border-[#2F4940] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#FFFEFA] dark:bg-[#12221E] border border-[#D7DFD8] dark:border-[#2F4940] shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#EDE9DE] dark:bg-[#0E1B18] border border-[#D7DFD8] dark:border-[#2F4940] text-[#146B58] dark:text-[#B3F5DA]">
                  Upcoming Products
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0B1513] dark:text-[#F5F2E9]">
                  Looking for our in-house AI products?
                </h3>
                <p className="text-sm text-[#52605B] dark:text-[#B1C7BE] leading-relaxed">
                  Explore our Sales Agent and Customizable Voice Agent currently in development.
                </p>
              </div>

              <Link to="/products" className="btn-secondary px-5 py-3 text-xs shrink-0 group">
                <span>View Products by DataBuks</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. FINAL CTA */}
        <section className="py-16 md:py-24 bg-[#F5F2E9] dark:bg-[#0B1513] border-t border-[#D7DFD8] dark:border-[#2F4940] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1513] dark:text-[#F5F2E9] font-heading max-w-2xl mx-auto">
              Ready to connect your business workflows to AI?
            </h2>
            <p className="text-base text-[#52605B] dark:text-[#B1C7BE] max-w-xl mx-auto leading-relaxed">
              Tell us what your team spends time searching for, triaging, or repeating manually. We'll discuss a practical approach.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <Link to="/contact?service=ai-solutions" className="w-full sm:w-auto btn-primary px-6 py-3.5 text-sm group">
                <span>Discuss an AI Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>

              <a
                href={`${siteConfig.brand.whatsappUrl}%20regarding%20AI%20Solutions`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto btn-secondary px-6 py-3.5 text-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
            <p className="text-xs text-[#52605B] dark:text-[#B1C7BE] pt-4">
              Based in Nagpur, India. Working worldwide.
            </p>
          </div>
        </section>
      </main>

      <SolutionDetailModal
        solution={activeModalSolution}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default AiSolutions;
