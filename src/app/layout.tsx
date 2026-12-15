import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { ChatProvider } from "@/context/ChatContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DatabuksAssistant } from "@/components/chat/DatabuksAssistant";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/data/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://databuks.org"),
  title: {
    default: "Databuks — Software, Data Analytics, Applied AI & AEO Studio",
    template: "%s | Databuks",
  },
  description: siteConfig.brand.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Databuks",
    title: "Databuks — Software, Data Analytics, Applied AI & AEO Studio",
    description: siteConfig.brand.description,
    images: [{ url: "/images/stock/hero-poster.webp", width: 1920, height: 1080 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Databuks — Software, Data Analytics, Applied AI & AEO Studio",
    description: siteConfig.brand.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brand.legalName,
    alternateName: siteConfig.brand.displayName,
    url: siteConfig.brand.websiteUrl,
    logo: `${siteConfig.brand.websiteUrl}/images/brand/databuks-logo.png`,
    email: siteConfig.brand.email,
    telephone: siteConfig.brand.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.brand.headquarters.city,
      addressRegion: siteConfig.brand.headquarters.region,
      addressCountry: siteConfig.brand.headquarters.country,
    },
    sameAs: siteConfig.brand.social.map((s) => s.href),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Databuks",
    url: siteConfig.brand.websiteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.brand.websiteUrl}/services?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white text-[#0A1F44] dark:bg-[#071226] dark:text-[#F4F6FA]">
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <ThemeProvider>
          <ChatProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0A1F44] focus:text-white focus:text-sm focus:font-semibold"
            >
              Skip to content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <DatabuksAssistant />
          </ChatProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
