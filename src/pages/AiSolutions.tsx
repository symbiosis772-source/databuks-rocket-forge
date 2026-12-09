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

      <main className="min-h-screen bg-[#F7F9FF] dark:bg-[#080C18] text-[#15203A] dark:text-[#F4F7FF] transition-colors duration-200">
        {/* 1. HUB HERO SECTION */}
        <section className="bg-[#EDF1FC] dark:bg-[#10172A] border-b border-[#D9E1F1] dark:border-[#2B3853] py-16 md:py-24 transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <RevealGroup className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] text-[#15203A] dark:text-[#F4F7FF] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#5146E5] dark:text-[#62DDEB]" />
                <span>Custom AI Development</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF] font-heading leading-[1.12]">
                AI systems built around your business knowledge and workflows.
              </h1>

              <p className="text-base sm:text-lg text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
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
                  className="btn-secondary px-6 py-3.5 text-sm bg-[#FFFFFF]/80 dark:bg-[#151E33]"
                >
                  <span>Explore Solutions</span>
                  <ArrowDown className="w-4 h-4 text-[#5146E5] dark:text-[#62DDEB]" />
                </button>
              </div>
            </RevealGroup>

            {/* 3-Part Explanation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14 pt-10 border-t border-[#D9E1F1] dark:border-[#2B3853]">
              <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] shadow-card space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] flex items-center justify-center">
                  <Database className="w-5 h-5 text-[#087C8B] dark:text-[#62DDEB]" />
                </div>
                <h2 className="text-lg font-bold text-[#15203A] dark:text-[#F4F7FF]">
                  RAG Systems
                </h2>
                <p className="text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                  Find relevant information in your approved documents and use it to support answers with references.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] shadow-card space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#5146E5] dark:text-[#635BFF]" />
                </div>
                <h2 className="text-lg font-bold text-[#15203A] dark:text-[#F4F7FF]">
                  AI Agents
                </h2>
                <p className="text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                  Use business tools to carry out defined tasks within agreed permissions and human review points.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] shadow-card space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-[#087C8B] dark:text-[#62DDEB]" />
                </div>
                <h2 className="text-lg font-bold text-[#15203A] dark:text-[#F4F7FF]">
                  Automation
                </h2>
                <p className="text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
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
        <section id="solutions-catalogue" className="py-16 md:py-24 bg-[#F7F9FF] dark:bg-[#080C18] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9E1F1] dark:border-[#2B3853] pb-8">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB] block">
                  Solution Catalogue
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF] font-heading">
                  Examples of solutions we can build.
                </h2>
                <p className="text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                  Illustrative solution examples tailored around your documents, workflows, and permissions—not pre-built demos or finished client deployments.
                </p>
              </div>

              {/* Accessible Filter Tabs */}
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
                        ? "bg-[#5146E5] dark:bg-[#635BFF] text-white border-transparent shadow-subtle"
                        : "bg-[#FFFFFF] text-[#52617B] dark:bg-[#151E33] dark:text-[#B6C2D9] border-[#D9E1F1] dark:border-[#2B3853] hover:text-[#15203A] dark:hover:text-[#F4F7FF]"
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

            {/* Catalogue Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSolutions.map((solution) => (
                <SpotlightCard
                  key={solution.id}
                  className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] shadow-card flex flex-col justify-between group"
                >
                  <div className="flex flex-col h-full justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] text-[#5146E5] dark:text-[#62DDEB]">
                          {solution.category}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#15203A] dark:text-[#F4F7FF] group-hover:text-[#5146E5] dark:group-hover:text-[#62DDEB] transition-colors">
                        {solution.name}
                      </h3>

                      <div className="p-3 rounded-lg bg-[#F7F9FF] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] text-xs text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                        <span className="font-semibold text-[#15203A] dark:text-[#F4F7FF] block mb-0.5">
                          Problem:
                        </span>
                        {solution.problem}
                      </div>

                      <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                        {solution.shortExplanation}
                      </p>

                      <div className="pt-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#52617B] dark:text-[#B6C2D9] block mb-2">
                          Example flow:
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          {solution.steps.map((st, i) => (
                            <div
                              key={i}
                              className="text-[11px] px-2 py-1 rounded bg-[#EDF1FC]/70 dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] text-[#15203A] dark:text-[#F4F7FF] truncate"
                              title={st.name}
                            >
                              <span className="text-[#5146E5] dark:text-[#62DDEB] font-semibold mr-1">
                                {i + 1}.
                              </span>
                              {st.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-[#D9E1F1] dark:border-[#2B3853]">
                      <button
                        type="button"
                        onClick={() => setActiveModalSolution(solution)}
                        className="w-full btn-secondary px-4 py-2.5 text-xs bg-[#F7F9FF] dark:bg-[#10172A] group-hover:border-[#5146E5]/50 dark:group-hover:border-[#635BFF]/60"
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
        <section className="py-16 md:py-24 bg-[#EDF1FC] dark:bg-[#10172A] border-y border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB] block">
                How We Deliver
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF] font-heading">
                A clear four-stage delivery approach.
              </h2>
              <p className="text-sm md:text-base text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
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
                  className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] shadow-card space-y-3"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB]">
                    Stage {item.stage}
                  </span>
                  <h3 className="text-base font-bold text-[#15203A] dark:text-[#F4F7FF]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. DESIGN CONSIDERATIONS */}
        <section className="py-16 md:py-24 bg-[#F7F9FF] dark:bg-[#080C18] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5146E5] dark:text-[#62DDEB] block">
                Project Considerations
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF] font-heading">
                Practical safeguards we plan for every project.
              </h2>
              <p className="text-sm md:text-base text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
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
                  desc: "Track queries, retrieved sources, and workflow execution steps appropriate to your compliance needs.",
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
                    className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] shadow-card space-y-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#5146E5] dark:text-[#62DDEB]" />
                    </div>
                    <h3 className="text-base font-bold text-[#15203A] dark:text-[#F4F7FF]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. UPCOMING IN-HOUSE PRODUCTS CROSS-LINK */}
        <section className="py-12 bg-[#EDF1FC] dark:bg-[#10172A] border-t border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#FFFFFF] dark:bg-[#151E33] border border-[#D9E1F1] dark:border-[#2B3853] shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#EDF1FC] dark:bg-[#10172A] border border-[#D9E1F1] dark:border-[#2B3853] text-[#5146E5] dark:text-[#62DDEB]">
                  Upcoming Products
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#15203A] dark:text-[#F4F7FF]">
                  Looking for our in-house AI products?
                </h3>
                <p className="text-sm text-[#52617B] dark:text-[#B6C2D9] leading-relaxed">
                  Explore our Sales Agent and Customizable Voice Agent currently in development.
                </p>
              </div>

              <Link
                to="/products"
                className="btn-secondary px-5 py-3 text-xs shrink-0 group"
              >
                <span>View Products by DataBuks</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. FINAL CTA */}
        <section className="py-16 md:py-24 bg-[#F7F9FF] dark:bg-[#080C18] border-t border-[#D9E1F1] dark:border-[#2B3853] transition-colors duration-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#15203A] dark:text-[#F4F7FF] font-heading max-w-2xl mx-auto">
              Ready to connect your business workflows to AI?
            </h2>
            <p className="text-base text-[#52617B] dark:text-[#B6C2D9] max-w-xl mx-auto leading-relaxed">
              Tell us what your team spends time searching for, triaging, or repeating manually. We'll discuss a practical approach.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <Link
                to="/contact?service=ai-solutions"
                className="w-full sm:w-auto btn-primary px-6 py-3.5 text-sm group"
              >
                <span>Discuss an AI Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>

              <a
                href={`${siteConfig.brand.whatsappUrl}%20regarding%20AI%20Solutions`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto btn-secondary px-6 py-3.5 text-sm bg-[#FFFFFF]/80 dark:bg-[#151E33]"
              >
                <MessageSquare className="w-4 h-4 text-[#087C8B] dark:text-[#62DDEB]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
            <p className="text-xs text-[#52617B] dark:text-[#B6C2D9] pt-4">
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
