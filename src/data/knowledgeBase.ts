export interface KbSection {
  id: string;
  title: string;
  keywords: string[];
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export const KNOWLEDGE_BASE_MARKDOWN = `
# DataBuks Official Knowledge Base

## Company Overview
- Brand Name: DataBuks (DataBuks Technology Services)
- Location: Nagpur, Maharashtra, India — serving businesses, institutions, and founders worldwide.
- Website: https://databuks.org
- Contact Email: contact@databuks.org
- Phone / WhatsApp: +91 87886 06608
- Delivery Model: Direct builder communication (no non-technical account managers), written fixed-scope proposals before coding starts, milestone staging reviews, full source code & cloud ownership handover, and post-launch support windows.
- Supported Consultation Languages: English and Hindi.

## Core Services
1. Data Analytics & Business Intelligence (/services/data-analytics-bi): Operational KPI dashboards, scheduled reporting, PostgreSQL consolidation of legacy Excel sheets, inventory & dealer scheme telemetry.
2. AI & Machine Learning Solutions (/services/ai-ml-solutions): Retrieval-Augmented Generation (RAG) assistants anchored in approved internal docs, enquiry qualification & triage assistants, structured document/invoice extraction, strict permission boundaries and human handover.
3. Web & App Development (/services/web-app-development): Fast Next.js / React corporate websites, D2C & B2B storefronts, distributor portals, role-based operational ERPs, coaching/institute portals, and startup MVPs.
4. Digital Marketing & SEO (/services/digital-marketing-seo): Technical SEO hygiene, buyer-intent service pages, Core Web Vitals optimization, Open Graph metadata, and ethical conversion tracking.
5. AEO - Answer Engine Optimization (/services/answer-engine-optimization): Making brands accurately discoverable and cited across AI engines including ChatGPT, Google AI Overviews, Perplexity, Gemini, and Microsoft Copilot via JSON-LD schema markup, entity/knowledge-graph optimization, FAQ and answer-first content, brand mention & citation signals, and AI visibility audits.
6. Cloud & Data Engineering (/services/cloud-data-engineering): PostgreSQL database architecture, serverless cloud deployments (Vercel/Node.js), secure server-side API credential management, CDN asset delivery.
7. Business Automation & Integrations (/services/business-automation): Connecting web forms, CRMs, WhatsApp Business API notifications, Google Sheets, accounting software, and automated COA PDF / summary reporting.

## Upcoming In-House Products (/products)
- Sales Agent (Coming soon): An upcoming conversational sales-agent product in active development to gather visitor intent, collect structured details, and hand off leads to sales teams via WhatsApp or CRM.
- Customizable Voice Agent (Coming soon): An upcoming customizable voice-agent product configurable around business call flows, routine enquiries, appointment scheduling, and human staff escalation.

## Industries Served (/industries)
B2B Distribution & Manufacturing, Real Estate & PropTech, Education & Publishing, E-Commerce & Global D2C Brands, Biotech & Regulated Formulation Labs, FinTech Platforms & Hospitality.

## Published Case Studies (/case-studies)
- AudioTonic Trader (Distributor portal & inventory analytics)
- ReraProperty.com (RERA-registered real estate marketplace)
- BizFlow ERP (Multi-depot distribution ERP & automated reporting)
- Central Biotech (Formulation ERP & automated COA PDF system)
- EduManage (Role-partitioned institute, student & parent portal)
- LoveWithTrade (Automated rule-based execution & WebSocket interface)
- DnyanPath Publication, Sioura Jewellery, Agha Noor, St. John Mission High School, Spice Paradise, LottoBall Gaming.

## Delivery Process
Discover -> Strategy -> Build -> Launch -> Optimize.

## Pricing & Quotes Policy
Pricing and delivery timing depend on written project scope: total views/screens, custom logic, database structure, and third-party API integrations. No fixed automated prices are quoted without a scoping consultation. Contact us via /contact or +91 87886 06608 to request a documented estimate.

## Careers (/careers)
DataBuks welcomes portfolios from full-stack TypeScript/Next.js engineers, data/AI developers, and UI designers. Candidates can reach out via contact@databuks.org or the Contact/Careers intake.
`;

export const knowledgeBaseEntries: KbSection[] = [
  {
    id: "overview",
    title: "About DataBuks",
    keywords: ["who is databuks", "what is databuks", "who are you", "databuks", "company", "agency", "about", "nagpur", "headquarters", "global", "worldwide"],
    answer:
      "DataBuks (DataBuks Technology Services) is a software engineering, data analytics, and applied AI studio based in Nagpur, India serving businesses and founders worldwide. You work directly with our builders with written scope, milestone previews, and full source-code ownership.",
    linkLabel: "About DataBuks",
    linkHref: "/about",
  },
  {
    id: "services-list",
    title: "Services Offered",
    keywords: ["service", "services", "build", "offer", "capabilities", "do you do", "help"],
    answer:
      "DataBuks offers 7 core practices: Data Analytics & Business Intelligence, AI & Machine Learning Solutions (RAG & Agents), Web & App Development, Digital Marketing & SEO, AEO (Answer Engine Optimization), Cloud & Data Engineering, and Business Automation & Integrations.",
    linkLabel: "Explore All Services",
    linkHref: "/services",
  },
  {
    id: "aeo",
    title: "Answer Engine Optimization (AEO)",
    keywords: ["aeo", "answer engine", "chatgpt", "perplexity", "ai overview", "overviews", "gemini", "copilot", "schema", "citation", "discoverable"],
    answer:
      "Our AEO practice structures your website entities, JSON-LD schema markup, FAQ/answer-first pages, and citation signals so ChatGPT, Google AI Overviews, Perplexity, Gemini, and Copilot discover and cite your brand accurately.",
    linkLabel: "Explore AEO Service",
    linkHref: "/services/answer-engine-optimization",
  },
  {
    id: "ai-ml",
    title: "AI & ML / RAG Solutions",
    keywords: ["ai", "rag", "ml", "machine learning", "assistant", "chatbot", "agent", "agents", "document", "llm"],
    answer:
      "We build Retrieval-Augmented Generation (RAG) company knowledge assistants grounded strictly in approved documentation, structured enquiry triage assistants, and document parsing pipelines with human handover.",
    linkLabel: "Explore AI & ML Solutions",
    linkHref: "/services/ai-ml-solutions",
  },
  {
    id: "data-analytics",
    title: "Data Analytics & Cloud",
    keywords: ["data", "analytics", "bi", "dashboard", "business intelligence", "cloud", "postgres", "postgresql", "database", "erp", "reporting"],
    answer:
      "We consolidate fragmented spreadsheets and operational logs into structured PostgreSQL schemas, custom management KPI dashboards, and automated scheduled reports across cloud infrastructure you own.",
    linkLabel: "Data Analytics & BI",
    linkHref: "/services/data-analytics-bi",
  },
  {
    id: "web-app-automation",
    title: "Web, App & Automation",
    keywords: ["website", "web", "app", "mobile", "ecommerce", "store", "portal", "automation", "crm", "whatsapp", "api", "integration"],
    answer:
      "We build fast Next.js/React websites, distributor & institutional portals, manufacturing/distribution ERPs, and automated webhook/WhatsApp/CRM workflows.",
    linkLabel: "Web & App Development",
    linkHref: "/services/web-app-development",
  },
  {
    id: "products",
    title: "In-House AI Products",
    keywords: ["product", "products", "sales agent", "voice agent", "coming soon", "prototype"],
    answer:
      "Alongside custom client engagements, DataBuks is developing two upcoming in-house products (currently Coming soon): Sales Agent for structured inbound lead qualification, and Customizable Voice Agent for business call flows.",
    linkLabel: "View Upcoming Products",
    linkHref: "/products",
  },
  {
    id: "case-studies",
    title: "Case Studies & Industries",
    keywords: ["portfolio", "work", "case study", "case studies", "projects", "clients", "industry", "industries", "audiotonic", "reraproperty", "central biotech", "bizflow", "edumanage", "lovewithtrade"],
    answer:
      "We publish 12 documented client case studies including AudioTonic Trader, ReraProperty.com, BizFlow ERP, Central Biotech, EduManage, LoveWithTrade, DnyanPath Publication, Sioura Jewellery, and Agha Noor across distribution, healthcare/biotech, real estate, education, fintech, and e-commerce.",
    linkLabel: "Browse Case Studies",
    linkHref: "/case-studies",
  },
  {
    id: "process",
    title: "Delivery Process",
    keywords: ["process", "how you work", "methodology", "workflow", "discover", "strategy", "launch", "support"],
    answer:
      "Every engagement follows five structured phases: 01 Discover -> 02 Strategy -> 03 Build -> 04 Launch -> 05 Optimize, backed by written project milestones and full repository handover.",
  },
  {
    id: "pricing",
    title: "Pricing & Estimates",
    keywords: ["price", "pricing", "cost", "budget", "how much", "quote", "estimate", "charges", "fee", "timeline"],
    answer:
      "Pricing and delivery timing depend on your written project scope — screens, custom business rules, database design, and third-party API integrations. We provide a clear fixed-scope written estimate after a consultation rather than arbitrary fixed price lists.",
    linkLabel: "Request an Estimate",
    linkHref: "/contact",
  },
  {
    id: "contact",
    title: "Contact & Consultation",
    keywords: ["contact", "email", "phone", "call", "whatsapp", "book", "reach", "talk", "consult", "consultation", "hindi", "english"],
    answer:
      "You can reach DataBuks at contact@databuks.org or +91 87886 06608 (WhatsApp/Phone), based in Nagpur, India and working worldwide. Consultations are available in English and Hindi.",
    linkLabel: "Go to Contact Page",
    linkHref: "/contact",
  },
  {
    id: "careers",
    title: "Careers at DataBuks",
    keywords: ["career", "careers", "job", "jobs", "hiring", "hire", "apply", "internship", "developer role"],
    answer:
      "Builders, TypeScript/Next.js engineers, data/AI developers, and UI designers interested in joining our team can explore open engineering tracks and submit their profile on our Careers page or email contact@databuks.org.",
    linkLabel: "View Careers",
    linkHref: "/careers",
  },
];

export const OFF_TOPIC_REFUSAL =
  "I can only help with questions about Databuks and our services. Would you like to know about our services or book a consultation?";

export const UNKNOWN_INFO_FALLBACK =
  "I don't have that information, please contact our team at contact@databuks.org or +91 87886 06608.";
