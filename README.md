# DataBuks Enterprise Platform (`databuks-enterprise`)

A standalone **Next.js 15 App Router + TypeScript + Tailwind CSS + Framer Motion** enterprise website for **DataBuks Technology Services** featuring Deep Navy (`#0A1F44`) + Electric Blue (`#007CC3`) + Warm CTA (`#C84B18`) styling, Light/Dark mode, full-screen looping video hero, mega-menu navigation, SEO/AEO JSON-LD schemas, and the retrieval-grounded **Databuks Assistant** chatbot.

## Folder Structure

```text
databuks-enterprise/
├── public/
│   ├── images/
│   │   ├── brand/              # Verified DataBuks dark & light logos
│   │   ├── portfolio/          # 12 real shipped client project screenshots
│   │   └── stock/              # Compressed royalty-free WebP stock & hero poster assets
│   └── media/
│       ├── hero-enterprise.mp4 # 1080p compressed background hero video (muted, 1.86 MB)
│       └── hero-enterprise.webm# VP9 WebM fallback hero stream
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts   # Databuks Assistant serverless endpoint (Gemini/OpenAI + KB fallback)
│   │   │   └── lead/route.ts   # Enquiry / Newsletter / Chatbot lead capture endpoint
│   │   ├── about/page.tsx
│   │   ├── careers/page.tsx
│   │   ├── case-studies/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── cookies/page.tsx
│   │   ├── industries/page.tsx
│   │   ├── insights/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── products/page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx # Includes Service, FAQPage & BreadcrumbList JSON-LD schemas
│   │   ├── terms/page.tsx
│   │   ├── layout.tsx          # Plus Jakarta Sans + Inter, Organization & WebSite JSON-LD
│   │   ├── page.tsx            # Full 10-section enterprise Home page
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── chat/DatabuksAssistant.tsx
│   │   ├── contact/ContactFormClient.tsx
│   │   ├── home/
│   │   │   ├── EnterpriseHero.tsx
│   │   │   └── HomeSections.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   ├── portfolio/CaseStudiesGallery.tsx
│   │   └── seo/JsonLd.tsx
│   ├── context/
│   │   ├── ChatContext.tsx
│   │   └── ThemeContext.tsx
│   └── data/
│       ├── industries.ts
│       ├── insights.ts
│       ├── knowledgeBase.ts    # Grounded KB Markdown & structured entries
│       ├── mediaCredits.ts
│       ├── projects.ts         # 12 factual DataBuks client builds
│       ├── services.ts         # 7 core practices including AEO
│       └── siteConfig.ts
└── .env.example
```

## Setup & Deployment (Local + Vercel)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in `.env.local` (or Vercel Project Settings) from `.env.example`:
   - Set either `GEMINI_API_KEY` or `OPENAI_API_KEY` for live LLM responses grounded in `src/data/knowledgeBase.ts`. When unset, `/api/chat` automatically uses built-in deterministic KB/FAQ retrieval fallback.
   - Optionally set `LEAD_WEBHOOK_URL` and/or `RESEND_API_KEY` + `CONTACT_NOTIFICATION_EMAIL` for forwarding contact, newsletter, and chatbot leads.
3. Run development server:
   ```bash
   npm run dev
   ```
4. Build for production & verify:
   ```bash
   npm run build && npm run start
   ```
