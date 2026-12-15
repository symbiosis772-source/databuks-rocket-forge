export interface ServiceOffering {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface EnterpriseService {
  slug: string;
  name: string;
  shortName: string;
  iconName: string;
  heroHeadline: string;
  heroSummary: string;
  image: string;
  imageAlt: string;
  overview: string;
  keyOfferings: ServiceOffering[];
  benefits: string[];
  relatedCaseStudySlug: string;
  faqs: ServiceFaq[];
}

export const enterpriseServices: EnterpriseService[] = [
  {
    slug: "data-analytics-bi",
    name: "Data Analytics & Business Intelligence",
    shortName: "Data Analytics & BI",
    iconName: "BarChart3",
    heroHeadline: "Turn fragmented spreadsheets and operational logs into decision-ready intelligence.",
    heroSummary:
      "Data models, automated reporting pipelines, and live operational dashboards built for distributors, manufacturers, and multi-team organisations.",
    image: "/images/stock/service-analytics.webp",
    imageAlt: "Modern business intelligence analytics workstation showing KPI dashboards and trends",
    overview:
      "Growing organisations often hold vital sales, stock, formulation, and financial metrics across disconnected spreadsheets and regional tools. DataBuks structures your underlying schema, eliminates duplicate manual reconciliation, and ships role-gated reporting portals tailored to daily operations.",
    keyOfferings: [
      {
        title: "Operational KPI Dashboards",
        description:
          "Live management consoles summarizing regional revenue, inventory balances, quotation status, and dispatch metrics.",
      },
      {
        title: "Automated Scheduled Reporting",
        description:
          "Scheduled executive summaries compiled from verified operational data and delivered automatically to leadership teams.",
      },
      {
        title: "Multi-Source Data Consolidation",
        description:
          "Normalize spreadsheets, billing logs, and portal databases into queryable PostgreSQL schemas with clear audit trails.",
      },
      {
        title: "Inventory & Scheme Telemetry",
        description:
          "Live depot-to-dealer stock visibility, promotional scheme calculations, and low-inventory threshold alerts.",
      },
    ],
    benefits: [
      "Replace manual spreadsheet merges with single-source operational reporting",
      "Role-based access permissions protecting sensitive pricing and margin tables",
      "Fast query execution tailored to non-technical operations managers",
      "Full schema and query ownership delivered with zero proprietary lock-in",
    ],
    relatedCaseStudySlug: "audiotonic",
    faqs: [
      {
        question: "Can you integrate our existing Excel sheets and legacy billing exports?",
        answer:
          "Yes. We build clean ingestion scripts and CSV/API bridges that validate formatting, catch anomalies, and load historical records into a central relational database.",
      },
      {
        question: "Do our managers need SQL skills to pull custom summaries?",
        answer:
          "No. Every dashboard includes filter controls by date range, warehouse, sales representative, or product category alongside structured export options.",
      },
    ],
  },
  {
    slug: "ai-ml-solutions",
    name: "AI & Machine Learning Solutions",
    shortName: "AI & ML Solutions",
    iconName: "Bot",
    heroHeadline: "Practical AI systems anchored in approved company knowledge and human oversight.",
    heroSummary:
      "Retrieval-Augmented Generation (RAG) assistants, document extraction workflows, and structured AI agents built with strict access guardrails.",
    image: "/images/stock/service-ai.webp",
    imageAlt: "Dark-mode software engineering workstation running RAG knowledge retrieval and AI workflows",
    overview:
      "Enterprise teams do not need speculative demos — they need dependable assistants that find accurate facts inside permitted manuals, extract fields from incoming PDFs cleanly, and escalate uncertain cases directly to human staff.",
    keyOfferings: [
      {
        title: "Company Knowledge RAG Systems",
        description:
          "Searchable assistants over approved SOPs, product manuals, and policy guides that return answers with direct source references.",
      },
      {
        title: "AI Enquiry & Triage Assistants",
        description:
          "Qualify incoming customer requests, gather structured requirement fields, and pass complete summaries to human representatives.",
      },
      {
        title: "Document & Invoice Extraction",
        description:
          "Parse structured line items from uploaded PDFs or forms with deterministic validation and manual exception queues.",
      },
      {
        title: "Custom Evaluation & Permission Boundaries",
        description:
          "Test retrieval quality against real business queries while enforcing strict user roles and missing-answer fallbacks.",
      },
    ],
    benefits: [
      "Grounded outputs referencing verified internal documentation",
      "Clear escalation paths to human staff whenever confidence or context is insufficient",
      "Transparent API spend tracking, rate limits, and logging",
      "Flexible integration across web portals, WhatsApp workflows, and internal tools",
    ],
    relatedCaseStudySlug: "lovewithtrade",
    faqs: [
      {
        question: "How do you reduce fabricated answers in AI assistants?",
        answer:
          "We structure retrieval pipelines to draw strictly from approved document chunks, include source links for verification, and configure strict refusals when relevant material is missing.",
      },
      {
        question: "Are DataBuks' Sales Agent and Voice Agent products included here?",
        answer:
          "Custom AI agents are delivered as tailored client engagements today, while our packaged Sales Agent and Customizable Voice Agent products are currently in active development with concept previews available.",
      },
    ],
  },
  {
    slug: "web-app-development",
    name: "Web & App Development",
    shortName: "Web & App Dev",
    iconName: "Globe",
    heroHeadline: "High-speed websites, distributor portals, and custom operational web applications.",
    heroSummary:
      "From responsive Next.js storefronts and marketplaces to role-based ERPs built cleanly around how your customers and staff actually work.",
    image: "/images/stock/service-web-app.webp",
    imageAlt: "Software engineering display with code editor and responsive web application interface",
    overview:
      "Your website is often the first proof of credibility for global buyers, while your internal web applications determine how reliably your team operates. DataBuks engineers both cleanly under modern React, Next.js, TypeScript, and PostgreSQL stacks.",
    keyOfferings: [
      {
        title: "Corporate Websites & Digital Storefronts",
        description:
          "Fast, accessible websites and D2C/B2B e-commerce stores designed for clarity across desktop and mobile devices.",
      },
      {
        title: "Customer, Partner & Distributor Portals",
        description:
          "Authenticated portals enabling dealers, parents, authors, or buyers to track orders, invoices, schedules, and approvals.",
      },
      {
        title: "Custom Operations ERPs & Workflow Apps",
        description:
          "Tailored systems managing manufacturing formulations, COA exports, multi-depot transfers, and batch ledgers.",
      },
      {
        title: "Founder MVP & SaaS Product Builds",
        description:
          "Focused first versions prioritizing core user workflows, clean database schemas, and production readiness.",
      },
    ],
    benefits: [
      "Full source repository and cloud deployment account handover",
      "Clean Core Web Vitals performance optimized for mobile and global networks",
      "Role-partitioned access controls across Admin, Staff, Partner, and Customer logins",
      "Built for maintainability without bloated third-party plugins",
    ],
    relatedCaseStudySlug: "reraproperty",
    faqs: [
      {
        question: "Can you upgrade or rebuild an existing slow website or portal?",
        answer:
          "Yes. We regularly modernize legacy sites and portals, improving mobile usability, page speed, structured SEO/AEO metadata, and backend integrations without starting from scratch unnecessarily.",
      },
      {
        question: "What technology stack does DataBuks use for web applications?",
        answer:
          "We build primarily with Next.js, React, TypeScript, Tailwind CSS, Node.js, and PostgreSQL, choosing proven open standards you own completely.",
      },
    ],
  },
  {
    slug: "digital-marketing-seo",
    name: "Digital Marketing & SEO",
    shortName: "Digital Marketing & SEO",
    iconName: "TrendingUp",
    heroHeadline: "Search architecture and conversion pathways built for sustainable buyer discovery.",
    heroSummary:
      "Technical SEO, landing page architecture, local and global search alignment, and direct enquiry conversion tracking.",
    image: "/images/stock/service-marketing.webp",
    imageAlt: "Digital marketing strategist analyzing search traffic and conversion reports on laptop",
    overview:
      "Traffic only matters when prospective buyers immediately understand what you offer and have a low-friction path to enquire. We pair clean technical SEO foundations with conversion-focused service architecture and measurable attribution.",
    keyOfferings: [
      {
        title: "Technical SEO & Site Performance",
        description:
          "Clean semantic headings, canonical URLs, XML sitemaps, mobile responsiveness, and rapid Core Web Vitals.",
      },
      {
        title: "Buyer-Intent Service Architecture",
        description:
          "Dedicated service, industry, and regional landing pages structured around clear commercial queries.",
      },
      {
        title: "Open Graph & Social Metadata",
        description:
          "Consistent link previews, structured descriptions, and clean indexing metadata across search engines.",
      },
      {
        title: "Enquiry Funnel & Attribution Setup",
        description:
          "Trackable contact forms, WhatsApp attribution, and CRM handoff visibility without intrusive dark patterns.",
      },
    ],
    benefits: [
      "Strong technical indexing hygiene baked directly into your site code",
      "Clear alignment between search queries and landing page offers",
      "Fast page loads improving bounce rates on mobile networks",
      "Ethical, white-hat structure built for long-term domain authority",
    ],
    relatedCaseStudySlug: "dnyanpath",
    faqs: [
      {
        question: "Do you bundle technical SEO with new website builds?",
        answer:
          "Yes. Semantic HTML, clean meta tags, Open Graph previews, sitemaps, robots directives, and mobile Core Web Vitals optimization are standard parts of every web delivery.",
      },
    ],
  },
  {
    slug: "answer-engine-optimization",
    name: "AEO (Answer Engine Optimization)",
    shortName: "AEO (AI Search)",
    iconName: "Sparkles",
    heroHeadline: "Make your brand accurately discoverable and cited across AI answer engines.",
    heroSummary:
      "Structure entities, JSON-LD graphs, FAQ knowledge blocks, and citation signals for ChatGPT, Google AI Overviews, Perplexity, Gemini, and Copilot.",
    image: "/images/stock/service-aeo.webp",
    imageAlt: "Structured search architecture visualization representing AI answer engine citation mapping",
    overview:
      "Buyers increasingly evaluate software and enterprise partners through synthesized AI answers rather than clicking through ten blue links. Answer Engine Optimization (AEO) ensures your brand, capabilities, and factual proofs are structured cleanly so LLMs and search systems retrieve and cite you accurately.",
    keyOfferings: [
      {
        title: "Structured Data & Schema Markup",
        description:
          "Comprehensive JSON-LD implementation for Organization, Service, FAQPage, Article, and BreadcrumbList schemas.",
      },
      {
        title: "Entity & Knowledge-Graph Optimization",
        description:
          "Clarify brand attributes, geographic footprint, capabilities, and relationships across machine-readable endpoints.",
      },
      {
        title: "FAQ & Answer-First Content Architecture",
        description:
          "Author concise, unambiguous service explanations and verified question-answer blocks designed for zero-hallucination retrieval.",
      },
      {
        title: "Brand Mention & Citation Building",
        description:
          "Strengthen factual third-party entity consistency, case study documentation, and clean canonical references.",
      },
      {
        title: "AI Visibility Audits & Reporting",
        description:
          "Systematic checks across major AI answer platforms to inspect how your brand is described, cited, or omitted.",
      },
    ],
    benefits: [
      "Clear machine-readable facts reducing misrepresentation by AI summaries",
      "Dual improvement for both traditional organic search and AI answer engines",
      "Verified schema validation without brittle client-side script injection",
      "Grounded, factual brand messaging across every service and FAQ route",
    ],
    relatedCaseStudySlug: "reraproperty",
    faqs: [
      {
        question: "How does AEO differ from traditional SEO?",
        answer:
          "Traditional SEO focuses primarily on ranking pages for keyword queries, whereas AEO structures entities, schema graphs, and concise answer-first passages so AI engines like ChatGPT, Google AI Overviews, Perplexity, Gemini, and Copilot can extract and cite verified brand facts directly.",
      },
      {
        question: "Does AEO replace technical SEO?",
        answer:
          "No. AEO builds directly on clean technical SEO — crawlability, semantic headings, canonical links, and Core Web Vitals remain foundational for search and retrieval crawlers alike.",
      },
    ],
  },
  {
    slug: "cloud-data-engineering",
    name: "Cloud & Data Engineering",
    shortName: "Cloud & Data Eng",
    iconName: "Database",
    heroHeadline: "Reliable cloud deployments, relational databases, and resilient API infrastructure.",
    heroSummary:
      "PostgreSQL modeling, serverless deployments on Vercel and cloud providers, CDN asset pipelines, and encrypted credential handling.",
    image: "/images/stock/service-cloud.webp",
    imageAlt: "Enterprise data center corridor with illuminated server racks and network cabling",
    overview:
      "Applications fail when underlying data models or hosting pipelines are neglected. DataBuks architects clean relational schemas, low-latency API endpoints, CDN asset optimization, and disciplined cloud environments you control end-to-end.",
    keyOfferings: [
      {
        title: "PostgreSQL Database Architecture",
        description:
          "Normalized relational schemas, role permissions, indexing strategies, and transactional audit trails.",
      },
      {
        title: "Serverless & Edge Deployments",
        description:
          "Production CI/CD workflows, environment separation, SSL security, and asset compression for rapid global delivery.",
      },
      {
        title: "Secure API & Credential Architecture",
        description:
          "Server-side API proxies keeping keys private, encrypted token storage, and input schema validation.",
      },
      {
        title: "High-Traffic Asset & CDN Pipelines",
        description:
          "Responsive AVIF/WebP delivery, lazy loading, and cache policies engineered for peak traffic spikes.",
      },
    ],
    benefits: [
      "Clean, portable cloud configurations hosted inside accounts owned by your company",
      "Strict separation of public frontend assets and protected server-side secrets",
      "Built-in monitoring hooks and error logging",
      "Predictable hosting costs right-sized to actual traffic",
    ],
    relatedCaseStudySlug: "aghanoor",
    faqs: [
      {
        question: "Who owns our cloud servers, repositories, and databases after launch?",
        answer:
          "You do. We provision under your company accounts or transfer repositories and billing cleanly upon sign-off.",
      },
    ],
  },
  {
    slug: "business-automation",
    name: "Business Automation & Integrations",
    shortName: "Automation & Workflows",
    iconName: "Workflow",
    heroHeadline: "Connect your everyday tools and eliminate repetitive manual data entry.",
    heroSummary:
      "Enquiry routing, WhatsApp Business API alerts, ERP stock transfers, COA PDF generation, and CRM syncing without brittle hacks.",
    image: "/images/stock/service-automation.webp",
    imageAlt: "Ultrawide workstation and laptop illustrating connected workflow automation nodes",
    overview:
      "Copying form leads into spreadsheets, forwarding alerts manually on WhatsApp, and reconciling multi-location dispatches drain hours every week. DataBuks connects your web interfaces, CRMs, WhatsApp notifications, and databases reliably.",
    keyOfferings: [
      {
        title: "Enquiry-to-CRM & WhatsApp Routing",
        description:
          "Validate incoming website enquiries automatically, update structured records, and alert sales leads instantly.",
      },
      {
        title: "Document & Certificate Automation",
        description:
          "Generate standardized quotations, fee receipts, and batch Certificates of Analysis directly from verified operational inputs.",
      },
      {
        title: "Webhook & REST API Middleware",
        description:
          "Connect third-party payment gateways, Google Sheets, accounting software, and custom portals with retry logic.",
      },
      {
        title: "Scheduled Executive Digests",
        description:
          "Automate recurring end-of-day or weekly summary reports delivered directly to management stakeholders.",
      },
    ],
    benefits: [
      "Noticeably fewer manual copy-paste errors across sales and operations",
      "Faster enquiry response via instant structured context handoffs",
      "Clear exception logging when upstream third-party APIs fail",
      "Deterministic workflows separated cleanly from probabilistic AI steps",
    ],
    relatedCaseStudySlug: "bizflow",
    faqs: [
      {
        question: "Can you automate notifications on WhatsApp and email together?",
        answer:
          "Yes. Where business accounts and API providers are configured, we build compliant notification triggers alongside email and CRM webhooks.",
      },
    ],
  },
];
