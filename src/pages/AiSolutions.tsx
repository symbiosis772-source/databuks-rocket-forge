import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  Sparkles,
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

      <main className="min-h-screen bg-[#FBF3EB] dark:bg-[#191214] text-[#302125] dark:text-[#FFF5EE] transition-colors duration-200">
        {/* 1. HERO SECTION */}
        <section className="bg-[#F1E2D6] dark:bg-[#24191D] border-b border-[#DDC7C1] dark:border-[#50363F] py-16 md:py-24 transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] text-[#70283D] dark:text-[#F0D5C4] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#70283D] dark:text-[#D6A0AB]" />
                <span>Custom AI Development</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE] font-heading leading-[1.12]">
                AI systems built around your business knowledge and workflows.
              </h1>

              <p className="text-base sm:text-lg text-[#302125] dark:text-[#D1BDBF] leading-relaxed">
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14 pt-10 border-t border-[#DDC7C1] dark:border-[#50363F]">
              <div className="p-6 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] shadow-card space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] border border-[#C58F95]/50 dark:border-[#50363F] flex items-center justify-center">
                  <Database className="w-5 h-5 text-[#70283D] dark:text-[#F0D5C4]" />
                </div>
                <h2 className="text-lg font-bold text-[#70283D] dark:text-[#FFF5EE]">
                  RAG Systems
                </h2>
                <p className="text-sm text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                  Find relevant information in your approved documents and use it to support answers with references.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] shadow-card space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] border border-[#C58F95]/50 dark:border-[#50363F] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#70283D] dark:text-[#F0D5C4]" />
                </div>
                <h2 className="text-lg font-bold text-[#70283D] dark:text-[#FFF5EE]">
                  AI Agents
                </h2>
                <p className="text-sm text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                  Use business tools to carry out defined tasks within agreed permissions and human review points.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] shadow-card space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] border border-[#C58F95]/50 dark:border-[#50363F] flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-[#70283D] dark:text-[#F0D5C4]" />
                </div>
                <h2 className="text-lg font-bold text-[#70283D] dark:text-[#FFF5EE]">
                  Automation
                </h2>
                <p className="text-sm text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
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
        <section id="solutions-catalogue" className="py-16 md:py-24 bg-[#FBF3EB] dark:bg-[#191214] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DDC7C1] dark:border-[#50363F] pb-8">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
                  Solution Catalogue
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE] font-heading">
                  Examples of solutions we can build.
                </h2>
                <p className="text-sm text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                  Illustrative solution examples tailored around your documents, workflows, and permissions—not ready-made products or live client demos.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter solutions by category">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors duration-200 focus-ring ${
                      selectedCategory === cat
                        ? "bg-[#70283D] text-white dark:bg-[#F0D5C4] dark:text-[#30101A] border-transparent shadow-subtle"
                        : "bg-[#FFFCF8] text-[#705D60] dark:bg-[#2D2025] dark:text-[#D1BDBF] border-[#DDC7C1] dark:border-[#50363F] hover:text-[#70283D] dark:hover:text-[#FFF5EE]"
                    }`}
                  >
                    {cat}
                    <span className="ml-1.5 opacity-75">
                      ({cat === "All" ? aiSolutionsData.length : aiSolutionsData.filter((i) => i.category === cat).length})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSolutions.map((solution) => (
                <SpotlightCard
                  key={solution.id}
                  className="p-6 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] shadow-card flex flex-col justify-between group"
                >
                  <div className="flex flex-col h-full justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F1E2D6] dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] text-[#70283D] dark:text-[#F0D5C4]">
                          {solution.category}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#70283D] dark:text-[#FFF5EE] font-heading">
                        {solution.name}
                      </h3>

                      <div className="p-3 rounded-lg bg-[#FBF3EB] dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] text-xs text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                        <span className="font-semibold text-[#302125] dark:text-[#FFF5EE] block mb-0.5">
                          Problem:
                        </span>
                        {solution.problem}
                      </div>

                      <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                        {solution.shortExplanation}
                      </p>

                      <div className="pt-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#705D60] dark:text-[#D1BDBF] block mb-2">
                          Example flow:
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          {solution.steps.map((st, i) => (
                            <div
                              key={i}
                              className="text-[11px] px-2 py-1 rounded bg-[#F1E2D6]/60 dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] text-[#302125] dark:text-[#FFF5EE] truncate"
                              title={st.name}
                            >
                              <span className="text-[#70283D] dark:text-[#D6A0AB] font-semibold mr-1">
                                {i + 1}.
                              </span>
                              {st.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-[#DDC7C1] dark:border-[#50363F]">
                      <button
                        type="button"
                        onClick={() => setActiveModalSolution(solution)}
                        className="w-full btn-secondary px-4 py-2.5 text-xs"
                      >
                        <span>Explore solution</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* 3. DELIVERY APPROACH */}
        <section className="py-16 md:py-24 bg-[#F1E2D6] dark:bg-[#24191D] border-y border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
                How We Deliver
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE] font-heading">
                A clear four-stage delivery approach.
              </h2>
              <p className="text-sm md:text-base text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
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
                  className="p-6 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] shadow-card space-y-3"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB]">
                    Stage {item.stage}
                  </span>
                  <h3 className="text-base font-bold text-[#302125] dark:text-[#FFF5EE]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. DESIGN CONSIDERATIONS */}
        <section className="py-16 md:py-24 bg-[#FBF3EB] dark:bg-[#191214] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#70283D] dark:text-[#D6A0AB] block">
                Project Considerations
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE] font-heading">
                Practical safeguards we plan for every project.
              </h2>
              <p className="text-sm md:text-base text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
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
                    className="p-6 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] shadow-card space-y-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#F1E2D6] dark:bg-[#24191D] border border-[#C58F95]/50 dark:border-[#50363F] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#70283D] dark:text-[#F0D5C4]" />
                    </div>
                    <h3 className="text-base font-bold text-[#70283D] dark:text-[#FFF5EE]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. PRODUCTS LINK */}
        <section className="py-12 bg-[#F1E2D6] dark:bg-[#24191D] border-t border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#FFFCF8] dark:bg-[#2D2025] border border-[#DDC7C1] dark:border-[#50363F] shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#F1E2D6] dark:bg-[#24191D] border border-[#DDC7C1] dark:border-[#50363F] text-[#70283D] dark:text-[#D6A0AB]">
                  Upcoming Products
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#70283D] dark:text-[#FFF5EE]">
                  Looking for our in-house AI products?
                </h3>
                <p className="text-sm text-[#705D60] dark:text-[#D1BDBF] leading-relaxed">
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
        <section className="py-16 md:py-24 bg-[#FBF3EB] dark:bg-[#191214] border-t border-[#DDC7C1] dark:border-[#50363F] transition-colors duration-200">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#70283D] dark:text-[#FFF5EE] font-heading max-w-2xl mx-auto">
              Ready to connect your business workflows to AI?
            </h2>
            <p className="text-base text-[#705D60] dark:text-[#D1BDBF] max-w-xl mx-auto leading-relaxed">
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
            <p className="text-xs text-[#705D60] dark:text-[#D1BDBF] pt-4">
              Based in Nagpur, India. Working worldwide.
            </p>
          </div>
        </section>
      </main>

      <SolutionDetailModal
        solution={activeModalSolution}
        onClose={() => setActiveModalSolution(null)}
      />
    </>
  );
};

export default AiSolutions;
