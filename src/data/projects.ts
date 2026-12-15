export interface CaseStudyItem {
  id: string;
  slug: string;
  name: string;
  category: "Apps & Software" | "Websites & Commerce" | "Automation & ERP" | "AI & FinTech";
  industry: string;
  tagline: string;
  shortSummary: string;
  image: string;
  liveUrl?: string;
  featured: boolean;
  clientContext: string;
  clientProblem: string;
  databuksContribution: string;
  deliveredCapabilities: string[];
  toolsUsed: string[];
  factualOutcome: string;
}

export const caseStudies: CaseStudyItem[] = [
  {
    id: "audiotonic",
    slug: "audiotonic",
    name: "AudioTonic Trader",
    category: "Apps & Software",
    industry: "B2B Distribution & Retail",
    tagline: "Distributor portal & management dashboard",
    shortSummary:
      "A dedicated trader operations portal for AudioTonic Nagpur to track distributor sales, invoices, quotations, and live stock analytics.",
    image: "/images/portfolio/audiotonic.png",
    liveUrl: "https://app.audiotonicnagpur.com",
    featured: true,
    clientContext:
      "AudioTonic is a professional audio electronics distributor and retailer operating out of Nagpur, managing inventory, dealer orders, and sales rep accounts.",
    clientProblem:
      "Routine sales reporting, dealer quotations, and order reconciliations were handled over phone calls and manual files, making live stock allocation difficult.",
    databuksContribution:
      "Designed and developed a responsive trader portal providing role-specific views for management, inventory coordinators, and field sales representatives.",
    deliveredCapabilities: [
      "Distributor sales dashboard with daily and monthly volume totals",
      "Quotation generation and digital invoice recordkeeping",
      "Stock availability and product catalog analytics",
      "Role-based authentication preventing unauthorized price edits",
      "Mobile-ready workflow for field sales representatives",
    ],
    toolsUsed: ["React", "Tailwind CSS", "REST APIs", "PostgreSQL"],
    factualOutcome:
      "Delivered a centralized web dashboard that replaced scattered paperwork with structured digital order and quotation workflows.",
  },
  {
    id: "reraproperty",
    slug: "reraproperty",
    name: "ReraProperty.com",
    category: "Websites & Commerce",
    industry: "Real Estate Marketplace",
    tagline: "RERA-registered property discovery marketplace",
    shortSummary:
      "Clean search and listing marketplace engineered for property buyers to discover verified RERA-registered developments across Maharashtra.",
    image: "/images/portfolio/reraproperty.png",
    liveUrl: "https://reraproperty.com",
    featured: true,
    clientContext:
      "ReraProperty is an Indian real estate discovery platform focused on regulatory transparency, connecting prospective buyers with registered developers.",
    clientProblem:
      "Home buyers needed a reliable way to filter RERA-registered projects by city, locality, and registration number without deceptive ad clutter.",
    databuksContribution:
      "Architected a responsive property portal with fast search indexing, standardized project templates, and direct builder enquiry capture.",
    deliveredCapabilities: [
      "RERA project directory organized by district, configuration, and developer",
      "Structured detail pages displaying amenities, layout plans, and registration IDs",
      "Lead capture routing buyer inquiries directly to verified developer teams",
      "Mobile-first search navigation",
    ],
    toolsUsed: ["Next.js", "Tailwind CSS", "Search Indexing", "Cloud Database"],
    factualOutcome:
      "Built an accessible property discovery platform enabling transparent filtering of registered projects and direct enquiry routing.",
  },
  {
    id: "bizflow",
    slug: "bizflow",
    name: "BizFlow ERP",
    category: "Automation & ERP",
    industry: "Distribution & Operations",
    tagline: "Distribution ERP & automated reporting pipeline",
    shortSummary:
      "End-to-end operational ERP connecting sales reps, distributor orders, warehouse transfers, and scheduled executive reporting.",
    image: "/images/portfolio/bizflow.png",
    liveUrl: "https://bizflow-forge-76-1p53.vercel.app",
    featured: true,
    clientContext:
      "Regional distribution teams managing multi-warehouse stock points, sales territories, and promotional trade schemes.",
    clientProblem:
      "Depot stock transfers and rep orders suffered from delayed confirmations and inconsistent manual spreadsheets.",
    databuksContribution:
      "Engineered a unified distribution ERP automating order ingestion, scheme calculations, and daily summary reporting.",
    deliveredCapabilities: [
      "Distributor order ingestion and approval routing",
      "Multi-location warehouse stock transfer logging",
      "Automated trade promotional scheme calculation engine",
      "Scheduled daily management reporting",
    ],
    toolsUsed: ["React", "Node.js", "PostgreSQL", "Workflow Automation"],
    factualOutcome:
      "Replaced fragmented spreadsheets with unified operations software offering real-time visibility into inventory movement.",
  },
  {
    id: "centralbiotech",
    slug: "centralbiotech",
    name: "Central Biotech",
    category: "Apps & Software",
    industry: "Biotech & Agrochemical Manufacturing",
    tagline: "Formulation ERP & batch compliance system",
    shortSummary:
      "Manufacturing ERP managing raw materials, batch formulations, automated Certificate of Analysis (COA) PDFs, and audit logs.",
    image: "/images/portfolio/centralbiotech.png",
    liveUrl: "https://central-bloom-forge.vercel.app",
    featured: true,
    clientContext:
      "Agrochemical formulation and manufacturing facility requiring strict batch traceability and quality control documentation.",
    clientProblem:
      "Certificate of Analysis (COA) records and ingredient logs were maintained manually in paper registers, slowing dispatch clearance.",
    databuksContribution:
      "Built a custom formulation ERP automating batch ratio checks, COA PDF exports, and supervisor sign-off logs.",
    deliveredCapabilities: [
      "Batch formulation recipe validation",
      "Automated Certificate of Analysis (COA) PDF export",
      "Raw material inventory tracking with reorder alerts",
      "Role-gated audit trail for quality assurance sign-offs",
    ],
    toolsUsed: ["TypeScript", "React", "Node.js", "Database Automation"],
    factualOutcome:
      "Digitized manufacturing batch records and automated COA generation to accelerate quality validation prior to dispatch.",
  },
  {
    id: "edumanage",
    slug: "edumanage",
    name: "EduManage",
    category: "Apps & Software",
    industry: "Education & EdTech",
    tagline: "Role-partitioned institute management portal",
    shortSummary:
      "Unified portal for institute administrators, faculty, students, and parents covering attendance, fee installments, and study materials.",
    image: "/images/portfolio/edumanage.png",
    liveUrl: "https://class-connect-hub-ten.vercel.app",
    featured: true,
    clientContext:
      "Coaching academies and multi-batch institutes coordinating schedules, faculty cohorts, and fee tracking.",
    clientProblem:
      "Parents lacked transparent visibility into attendance while staff tracked manual fee installments across spreadsheets.",
    databuksContribution:
      "Developed a role-based institute platform with separate authenticated views for Admin, Teacher, Student, and Parent profiles.",
    deliveredCapabilities: [
      "Batch attendance tracking with absentee alerts",
      "Fee installment ledger and receipt generation",
      "Digital course material and assignment distribution",
      "Strict role-partitioned data access",
    ],
    toolsUsed: ["React", "Tailwind CSS", "Authentication", "Cloud Database"],
    factualOutcome:
      "Delivered a structured portal improving parent visibility and centralizing academic fee recordkeeping.",
  },
  {
    id: "lovewithtrade",
    slug: "lovewithtrade",
    name: "LoveWithTrade",
    category: "AI & FinTech",
    industry: "FinTech & Algorithmic Execution",
    tagline: "Automated rule-based execution interface",
    shortSummary:
      "Trading automation interface with multi-exchange API connectors, rule builders, stop-loss safeguards, and real-time logs.",
    image: "/images/portfolio/lovewithtrade.png",
    liveUrl: "https://lovewithtrade.com/",
    featured: true,
    clientContext:
      "Quantitative strategy platform supporting automated execution rules across digital asset exchanges.",
    clientProblem:
      "Manual order placement introduced delay and inconsistency; users needed deterministic trigger configuration with strict risk guardrails.",
    databuksContribution:
      "Built the responsive trading workspace, strategy configuration wizard, and encrypted client API credential controls.",
    deliveredCapabilities: [
      "Encrypted multi-exchange API credential management",
      "Rule-based strategy builder with stop-loss & trailing logic",
      "Real-time execution telemetry and log history",
      "Position limit safeguards",
    ],
    toolsUsed: ["React", "WebSockets", "Encryption", "Exchange APIs"],
    factualOutcome:
      "Delivered a low-latency trading automation portal featuring transparent activity logs and risk configuration controls.",
  },
  {
    id: "dnyanpath",
    slug: "dnyanpath",
    name: "DnyanPath Publication",
    category: "Websites & Commerce",
    industry: "Publishing & Education",
    tagline: "Digital publication catalog & author portal",
    shortSummary:
      "Comprehensive publishing portal highlighting academic catalogs, manuscript submission workflows, and direct author onboarding.",
    image: "/images/portfolio/dnyanpath.png",
    liveUrl: "https://dnyanpath.com",
    featured: false,
    clientContext:
      "Book publication house partnering with academic authors and educators across subject disciplines.",
    clientProblem:
      "Authors needed clarity on ISBN, editing, and publishing timelines, alongside a clean catalog for readers.",
    databuksContribution:
      "Engineered an editorial web portal with filterable book catalogs, manuscript intake forms, and WhatsApp onboarding flows.",
    deliveredCapabilities: [
      "Categorized book catalog by genre and author",
      "Manuscript submission intake workflow",
      "Step-by-step publication stage guides",
      "Direct author enquiry channels",
    ],
    toolsUsed: ["React", "Responsive Design", "Form Workflows"],
    factualOutcome:
      "Centralized manuscript submissions and catalog discovery for authors and academic buyers.",
  },
  {
    id: "sioura",
    slug: "sioura",
    name: "Sioura Jewellery",
    category: "Websites & Commerce",
    industry: "E-Commerce & Retail",
    tagline: "Handcrafted demifine jewellery storefront",
    shortSummary:
      "Modern D2C e-commerce platform with high-resolution product galleries, specification tabs, and UPI/card checkout.",
    image: "/images/portfolio/sioura.png",
    liveUrl: "https://siourajewellery.com",
    featured: false,
    clientContext: "Direct-to-consumer demifine jewellery label focused on contemporary collections.",
    clientProblem:
      "Required high-clarity product presentation paired with fast mobile checkout on standard Indian networks.",
    databuksContribution:
      "Built a refined storefront featuring fast image loading, detail zoom, and UPI payment integration.",
    deliveredCapabilities: [
      "Collection merchandising and product detail zoom",
      "Material, dimension & care specification views",
      "UPI and card payment gateway integration",
    ],
    toolsUsed: ["WooCommerce / React", "Payment Gateways", "Responsive CSS"],
    factualOutcome:
      "Launched a cohesive luxury-oriented e-commerce experience with streamlined mobile checkout.",
  },
  {
    id: "aghanoor",
    slug: "aghanoor",
    name: "Agha Noor",
    category: "Websites & Commerce",
    industry: "Apparel & Global Retail",
    tagline: "Multi-region international fashion storefront",
    shortSummary:
      "Scalable global apparel e-commerce storefront with currency switching, CDN asset delivery, and high-traffic collection handling.",
    image: "/images/portfolio/aghanoor.png",
    liveUrl: "https://aghanoorofficial.com",
    featured: false,
    clientContext: "International designer apparel brand serving global buyers across seasonal drops.",
    clientProblem:
      "Collection drops created high concurrent traffic demanding rapid image caching and localized currencies.",
    databuksContribution:
      "Engineered responsive merchandising templates, fast faceted filtering, and multi-currency checkout routing.",
    deliveredCapabilities: [
      "Geo-aware currency switcher",
      "High-speed CDN fabric detail delivery",
      "Faceted size, fabric & availability filters",
    ],
    toolsUsed: ["E-Commerce Architecture", "CDN Optimization", "Responsive UI"],
    factualOutcome:
      "Supported smooth customer browsing and mobile checkout through seasonal collection releases.",
  },
  {
    id: "stjohns",
    slug: "stjohns",
    name: "St. John Mission High School",
    category: "Websites & Commerce",
    industry: "Education",
    tagline: "Official school notice & admission portal",
    shortSummary:
      "Accessible institutional website hosting academic circulars, exam schedules, galleries, and parent admissions enquiries.",
    image: "/images/portfolio/stjohns.png",
    liveUrl: "https://www.stjohnssaoner.in/",
    featured: false,
    clientContext: "Regional K-12 mission school serving students and families in Maharashtra.",
    clientProblem:
      "Parents needed reliable digital access to academic notices, admission instructions, and schedules.",
    databuksContribution:
      "Designed an approachable institutional portal featuring structured noticeboards and admission capture.",
    deliveredCapabilities: [
      "Academic calendar & noticeboard sections",
      "Admission guidelines & enquiry form",
      "Campus gallery & location map",
    ],
    toolsUsed: ["HTML5", "CSS3", "Responsive Design"],
    factualOutcome:
      "Delivered clear, timely online access to institutional notices and admissions steps.",
  },
  {
    id: "spiceparadise",
    slug: "spiceparadise",
    name: "Spice Paradise",
    category: "Websites & Commerce",
    industry: "Hospitality & Dining",
    tagline: "Digital menu & table reservation system",
    shortSummary:
      "Hospitality web portal with categorized dietary menus, table reservation intake, and event catering bookings.",
    image: "/images/portfolio/spiceparadise.png",
    liveUrl: "https://tasty-table-hub-70.vercel.app",
    featured: false,
    clientContext: "Multi-cuisine dining restaurant and corporate event catering venue.",
    clientProblem:
      "Guests needed mobile menu access and direct table booking without manual phone bottlenecks.",
    databuksContribution:
      "Created a clean mobile-first digital menu with WhatsApp reservation routing.",
    deliveredCapabilities: [
      "Categorized menu with dietary indicators",
      "Guest reservation form & date selection",
      "Event catering enquiry workflows",
    ],
    toolsUsed: ["React", "Tailwind CSS", "Responsive UI"],
    factualOutcome:
      "Simplified dining menu browsing and automated incoming table reservation enquiries.",
  },
  {
    id: "lottoball",
    slug: "lottoball",
    name: "LottoBall Gaming",
    category: "Apps & Software",
    industry: "Entertainment Platforms",
    tagline: "Real-time number draw & audit web app",
    shortSummary:
      "Interactive draw web application with live countdown clocks, transparent draw logs, and administrative round controls.",
    image: "/images/portfolio/lottoball.png",
    liveUrl: "https://lucky-picks-play.lovable.app",
    featured: false,
    clientContext: "Digital entertainment platform hosting scheduled draw formats.",
    clientProblem:
      "Users needed instant draw countdowns and verifiable result history, paired with strict admin ledger control.",
    databuksContribution:
      "Developed the responsive frontend lobby, real-time draw countdown UI, and administrative round view.",
    deliveredCapabilities: [
      "Live countdown timers & result display",
      "Verifiable historical draw audit logs",
      "Admin round management interface",
    ],
    toolsUsed: ["React", "Tailwind CSS", "WebSockets"],
    factualOutcome:
      "Delivered a responsive interactive web portal backed by verifiable historical round records.",
  },
];
