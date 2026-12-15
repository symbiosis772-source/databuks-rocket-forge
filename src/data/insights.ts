export interface InsightArticle {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  tag: "AEO & Search" | "Applied AI & RAG" | "Systems Architecture" | "Automation";
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  faqs?: { question: string; answer: string }[];
}

export const insightsData: InsightArticle[] = [
  {
    slug: "answer-engine-optimization-architecture-for-b2b-agencies",
    title: "Answer Engine Optimization (AEO): Structuring B2B Services for AI Search Citations",
    date: "2026-12-02",
    readTime: "6 min read",
    tag: "AEO & Search",
    excerpt:
      "How schema graphs, explicit entity definitions, and answer-first engineering passages help ChatGPT, Perplexity, Gemini, and Google AI Overviews cite your business accurately.",
    image: "/images/stock/service-aeo.webp",
    imageAlt: "Connected network pathways illustrating structured AI answer engine entity links",
    sections: [
      {
        heading: "Why Answer Engines Retrieve Facts Differently Than Keyword Crawlers",
        body: [
          "Traditional organic search ranked documents primarily around link authority and keyword relevance. Modern answer engines — including ChatGPT Search, Google AI Overviews, Perplexity, Gemini, and Microsoft Copilot — decompose a page into verifiable claims, entity relationships, and concise answer paragraphs before synthesizing a cited summary.",
          "When agency pages bury service scope inside vague slogans or rely on unlabelled images, retrieval pipelines either skip the source or summarize capabilities inaccurately.",
        ],
      },
      {
        heading: "Five Engineering Foundations of Effective AEO",
        body: [
          "First, bind every core route with explicit JSON-LD schema: Organization for brand identity, WebSite for navigation targets, Service for each technical offering, FAQPage for direct Q&A extraction, and BreadcrumbList for taxonomy clarity.",
          "Second, write answer-first sections under clear semantic headings. Opening each capability block with a one-to-two sentence concrete summary — rather than abstract marketing prose — raises extraction fidelity dramatically.",
          "Third, maintain strict factual consistency across case studies, contact metadata, and canonical URLs so third-party citations reinforce the exact same verified facts.",
        ],
      },
    ],
    faqs: [
      {
        question: "How fast can technical AEO schema updates take effect?",
        answer:
          "Structured JSON-LD markup, canonical sitemaps, and answer-first content are readable immediately once crawled, though citation frequency across external answer engines updates according to each platform's re-indexing schedule.",
      },
    ],
  },
  {
    slug: "grounded-rag-systems-with-human-handover",
    title: "Designing Grounded RAG Systems with Permission Boundaries and Human Handover",
    date: "2026-11-18",
    readTime: "7 min read",
    tag: "Applied AI & RAG",
    excerpt:
      "Practical patterns for retrieving approved company documentation, enforcing source citations, and escalating low-confidence queries directly to staff.",
    image: "/images/stock/service-ai.webp",
    imageAlt: "Processor and AI engineering hardware detail representing retrieval pipelines",
    sections: [
      {
        heading: "Separating Knowledge Retrieval from Free-Form Generation",
        body: [
          "Most enterprise frustration with LLM deployments comes from treating general pre-trained weights as a factual database. For product specifications, dealer pricing policies, or operational SOPs, generation models must be strictly constrained to retrieved context.",
          "A disciplined Retrieval-Augmented Generation (RAG) architecture indexes only approved document versions, filters chunks by caller permissions prior to prompt assembly, and explicitly requires inline document titles or section anchors for every claim.",
        ],
      },
      {
        heading: "Designing Deterministic Handover & Refusal States",
        body: [
          "Equal attention belongs to missing information. Rather than letting an assistant improvise when confidence scores drop below threshold or when an enquiry falls outside defined business scope, systems should return a polite boundary statement and route the transcript to a human specialist.",
        ],
      },
    ],
  },
  {
    slug: "replacing-multi-depot-spreadsheets-with-role-based-portals",
    title: "Replacing Multi-Depot Spreadsheets with Role-Gated Operational Portals",
    date: "2026-10-29",
    readTime: "5 min read",
    tag: "Systems Architecture",
    excerpt:
      "Lessons from shipping distributor portals and manufacturing ERPs: clean PostgreSQL schemas, strict role permissions, and mobile field readiness.",
    image: "/images/stock/service-analytics.webp",
    imageAlt: "Analytics dashboard visualization on enterprise computer display",
    sections: [
      {
        heading: "When Spreadsheets Become Operational Liabilities",
        body: [
          "Distribution and batch manufacturing teams frequently outgrow shared spreadsheets long before adopting rigid monolithic ERP suites. Common symptoms include overwritten stock balances, delayed dealer quotes, and manual Certificate of Analysis formatting.",
        ],
      },
      {
        heading: "Start With Core Workflows Rather Than Bloated Modules",
        body: [
          "Custom operational portals succeed when built around exact daily tasks: field sales order entry, depot transfer approvals, role-locked pricing visibility, and automated PDF compliance exports backed by transactional relational tables.",
        ],
      },
    ],
  },
  {
    slug: "deterministic-automation-vs-ai-workflows",
    title: "Where Deterministic API Automation Beats Unconstrained AI Agents",
    date: "2026-10-12",
    readTime: "5 min read",
    tag: "Automation",
    excerpt:
      "Why mission-critical CRM routing, invoice exports, and webhook triggers should remain deterministic code even inside AI-assisted platforms.",
    image: "/images/stock/service-automation.webp",
    imageAlt: "Connected workflow nodes diagram across dark studio monitor and laptop",
    sections: [
      {
        heading: "Let Deterministic Code Handle Validation, Billing & Routing",
        body: [
          "Once an enquiry or document upload arrives, schema validation, database writes, WhatsApp/email dispatch triggers, and ledger calculations should always run through predictable deterministic handlers with clear retry policies and audit logs.",
          "AI belongs upstream for intent interpretation or unstructured field extraction — paired seamlessly with downstream rule checks and human exception queues.",
        ],
      },
    ],
  },
];
