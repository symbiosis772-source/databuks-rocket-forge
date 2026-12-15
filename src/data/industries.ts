export interface IndustryItem {
  slug: string;
  name: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  relevantCapabilities: string[];
  exampleProjectSlug?: string;
}

export const industriesData: IndustryItem[] = [
  {
    slug: "b2b-distribution-manufacturing",
    name: "B2B Distribution & Manufacturing",
    headline: "Distributor portals, warehouse sync, and batch formulation ERPs.",
    description:
      "Replace manual registers and telephone order reconciliations with unified dealer portals, depot stock transfer tracking, automated trade scheme math, and Certificate of Analysis (COA) workflows.",
    image: "/images/stock/industry-manufacturing.webp",
    imageAlt: "Modern warehouse distribution and logistics operations environment",
    relevantCapabilities: [
      "Role-based distributor and sales rep ordering portals",
      "Multi-depot stock transfers and promotional scheme engines",
      "Batch recipe control and automated COA PDF exports",
    ],
    exampleProjectSlug: "audiotonic",
  },
  {
    slug: "real-estate-proptech",
    name: "Real Estate & PropTech",
    headline: "Verified property discovery portals and developer enquiry capture.",
    description:
      "Responsive directory platforms structured by registration details, city, locality, floor plans, and direct lead routing to builder sales teams.",
    image: "/images/stock/industry-realestate.webp",
    imageAlt: "Contemporary corporate and residential architectural glass facade",
    relevantCapabilities: [
      "Faceted search directories with fast filtering",
      "RERA and regulatory ID display architecture",
      "Structured buyer enquiry capture and routing",
    ],
    exampleProjectSlug: "reraproperty",
  },
  {
    slug: "education-publishing",
    name: "Education, Institutes & Publishing",
    headline: "Student-parent portals, fee ledgers, and academic catalogs.",
    description:
      "Partitioned role portals connecting administrators, teachers, students, and parents alongside modern book catalogs and manuscript intake websites.",
    image: "/images/stock/industry-education.webp",
    imageAlt: "Modern collaborative learning and engineering workspace",
    relevantCapabilities: [
      "Attendance tracking, absentee alerts, and fee installment receipts",
      "Author manuscript portals and multi-subject book catalogs",
      "Digital school noticeboards and admission capture",
    ],
    exampleProjectSlug: "edumanage",
  },
  {
    slug: "ecommerce-d2c-brands",
    name: "E-Commerce & Global D2C Brands",
    headline: "High-clarity storefronts built for mobile speed and global buyers.",
    description:
      "Fast merchandising galleries, multi-currency storefront selectors, CDN asset pipelines, and smooth UPI or international checkout flows.",
    image: "/images/stock/industry-retail.webp",
    imageAlt: "Clean modern digital storefront interface viewed across desktop and mobile",
    relevantCapabilities: [
      "Multi-currency pricing and localized shipping rules",
      "High-speed AVIF/WebP image CDN optimization",
      "Streamlined mobile checkout and cart recovery flows",
    ],
    exampleProjectSlug: "aghanoor",
  },
  {
    slug: "biotech-healthcare-labs",
    name: "Biotech & Regulated Formulation Labs",
    headline: "Digital batch records, quality logs, and technical documentation AI.",
    description:
      "Strict formulation traceability, role-verified supervisor sign-offs, and referenced internal SOP retrieval systems.",
    image: "/images/stock/industry-healthcare.webp",
    imageAlt: "Modern biotech research laboratory and digital instrumentation",
    relevantCapabilities: [
      "Batch raw-material audit logs and threshold alerts",
      "Automated COA compliance PDF generation",
      "Permissioned RAG search across approved safety guides",
    ],
    exampleProjectSlug: "centralbiotech",
  },
  {
    slug: "fintech-hospitality-services",
    name: "FinTech Platforms & Service Firms",
    headline: "Rule-based execution tools, interactive portals, and AI discovery.",
    description:
      "From low-latency WebSocket strategy execution dashboards and hospitality reservation websites to enterprise AEO visibility and automated CRM routing.",
    image: "/images/stock/industry-fintech.webp",
    imageAlt: "Financial systems and software development workstation",
    relevantCapabilities: [
      "Real-time WebSocket execution interfaces and encrypted keys",
      "Digital menus, bookings, and direct WhatsApp workflows",
      "Answer Engine Optimization (AEO) and enquiry AI assistants",
    ],
    exampleProjectSlug: "lovewithtrade",
  },
];
