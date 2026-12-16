import React, { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { aiSolutionsData, AiSolution, SolutionCategory } from "@/data/aiSolutionsData";
import { useInquiry } from "@/context/InquiryContext";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { RagDiagram, AgentDiagram, AutomationDiagram, MiniSolutionFlow } from "@/components/animations/AiArchitectureDiagrams";
import { SolutionDetailModal } from "@/components/ai/SolutionDetailModal";
import FinalCtaSection from "@/components/home/FinalCtaSection";

const CATEGORIES: Array<"All" | SolutionCategory> = ["All", "RAG & Knowledge", "AI Agents", "Automation"];

export const AiSolutions: React.FC = () => {
  const [filter, setFilter] = useState<"All" | SolutionCategory>("All");
  const [selectedSolution, setSelectedSolution] = useState<AiSolution | null>(null);
  const { openInquiry } = useInquiry();

  const filtered =
    filter === "All"
      ? aiSolutionsData
      : aiSolutionsData.filter((s) => s.category === filter);

  return (
    <div className="pb-6">
      <SEO
        title="Custom AI Systems, RAG & Agents — DataBuks AI Solutions"
        description="Explore DataBuks AI Solutions: retrieval-augmented generation (RAG), bounded AI agents, and business workflow automations built for real operations."
        path="/ai-solutions"
      />

      {/* Hero Paper Sheet */}
      <div className="px-3 sm:px-6 pt-4 pb-8">
        <Paper
          as="section"
          stock="paper"
          tape="both"
          tapeKind="washi-dots"
          tilt={false}
          seed="ai-sol-hero"
          className="mx-auto max-w-6xl px-6 pt-10 pb-12 sm:px-12 space-y-6"
        >
          <p className="font-type text-xs sm:text-sm uppercase tracking-wider text-pencil-text">
            Custom AI Development
          </p>
          <Lettering
            as="h1"
            size="xl"
            tone="grape"
            wobble={0.35}
            seed="ai-sol-h1"
            className="text-4xl sm:text-6xl leading-[1.0]"
          >
            AI systems built around your business knowledge and workflows.
          </Lettering>
          <p className="max-w-2xl text-lg text-ink-soft leading-relaxed">
            We build retrieval-augmented generation systems, bounded AI agents, and connected automations that help teams find information, handle enquiries, and complete defined business tasks.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button type="button" size="lg" onClick={() => openInquiry("RAG & Knowledge Systems")}>
              <span>Discuss an AI Project</span>
              <Icon name="arrow-right" />
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#catalogue">
                <span>Browse Solution Catalogue</span>
              </a>
            </Button>
          </div>
        </Paper>
      </div>

      {/* Three-part Architecture Diagram Section */}
      <section className="px-3 sm:px-6 py-6">
        <div className="mx-auto max-w-6xl grid md:grid-cols-3 gap-6">
          <RagDiagram />
          <AgentDiagram />
          <AutomationDiagram />
        </div>
      </section>

      {/* Filterable Catalogue */}
      <section id="catalogue" className="px-3 sm:px-6 py-10">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-type text-xs uppercase text-ink-soft">Solution Blueprints</p>
              <h2 className="font-script text-4xl font-bold text-ink mt-1">
                Examples of solutions we can build
              </h2>
              <p className="text-sm text-ink-soft mt-1">
                Configurable custom implementations tailored to your approved tools and documentation — not off-the-shelf claims.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter AI solutions">
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <Button
                    key={cat}
                    type="button"
                    size="sm"
                    variant={active ? "default" : "outline"}
                    aria-pressed={active}
                    onClick={() => setFilter(cat)}
                  >
                    {cat}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((sol) => (
              <IndexCard
                key={sol.id}
                flag={sol.category === "RAG & Knowledge" ? "sky" : sol.category === "AI Agents" ? "grape" : "grass"}
                seed={`sol-${sol.id}`}
                className="max-w-none h-full"
              >
                <IndexCardHeader className="h-auto pt-4 pb-2 flex-wrap gap-2">
                  <Badge tone="lemon" size="sm">{sol.category}</Badge>
                  <IndexCardTitle className="w-full text-xl mt-1">{sol.name}</IndexCardTitle>
                </IndexCardHeader>
                <IndexCardContent className="space-y-3 leading-snug">
                  <p className="text-xs font-type text-pencil-text">
                    Problem: <span className="font-hand text-sm text-ink">{sol.problem}</span>
                  </p>
                  <p className="text-sm text-ink-soft">{sol.shortExplanation}</p>
                  <div className="pt-1">
                    <MiniSolutionFlow steps={sol.steps} />
                  </div>
                </IndexCardContent>
                <IndexCardFooter className="pt-4">
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    className="-ms-3"
                    onClick={() => setSelectedSolution(sol)}
                  >
                    <span>Explore solution</span>
                    <Icon name="arrow-right" />
                  </Button>
                </IndexCardFooter>
              </IndexCard>
            ))}
          </div>

          <Paper stock="pad" tilt={false} className="p-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-ink-soft">
              Looking for DataBuks&rsquo; upcoming standalone tools (<strong>Sales Agent</strong> and <strong>Customizable Voice Agent</strong>)?
            </p>
            <Button asChild variant="outline" size="sm">
              <Link to="/products">
                <span>View Products</span>
                <Icon name="arrow-right" />
              </Link>
            </Button>
          </Paper>
        </div>
      </section>

      <FinalCtaSection />

      <SolutionDetailModal
        solution={selectedSolution}
        onClose={() => setSelectedSolution(null)}
      />
    </div>
  );
};

export default AiSolutions;
