"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Search,
  Menu,
  X,
  ArrowRight,
  Sun,
  Moon,
  Bot,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useChat } from "@/context/ChatContext";
import { enterpriseServices } from "@/data/services";
import { industriesData } from "@/data/industries";
import { insightsData } from "@/data/insights";
import { caseStudies } from "@/data/projects";

type MegaMenuKey = "services" | "industries" | "insights" | "about" | null;

export const Header: React.FC = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { theme, toggleTheme } = useTheme();
  const { openChat } = useChat();

  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MegaMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isTransparent = isHome && !scrolled && !activeMenu;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{ title: string; type: string; href: string }> = [];

    for (const s of enterpriseServices) {
      if (s.name.toLowerCase().includes(q) || s.heroSummary.toLowerCase().includes(q)) {
        results.push({ title: s.name, type: "Service", href: `/services/${s.slug}` });
      }
    }
    for (const ind of industriesData) {
      if (ind.name.toLowerCase().includes(q) || ind.description.toLowerCase().includes(q)) {
        results.push({ title: ind.name, type: "Industry", href: `/industries#${ind.slug}` });
      }
    }
    for (const cs of caseStudies) {
      if (cs.name.toLowerCase().includes(q) || cs.shortSummary.toLowerCase().includes(q)) {
        results.push({ title: cs.name, type: "Case Study", href: `/case-studies/${cs.slug}` });
      }
    }
    for (const ins of insightsData) {
      if (ins.title.toLowerCase().includes(q) || ins.excerpt.toLowerCase().includes(q)) {
        results.push({ title: ins.title, type: "Insight", href: `/insights/${ins.slug}` });
      }
    }
    return results.slice(0, 8);
  }, [searchQuery]);

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors duration-150 focus-ring ${
      isTransparent
        ? active
          ? "text-white bg-white/15"
          : "text-white/90 hover:text-white hover:bg-white/10"
        : active
          ? "text-[#007CC3] dark:text-[#38BDF8] bg-[#F4F6FA] dark:bg-[#0E1D3B]"
          : "text-[#0A1F44] dark:text-[#F4F6FA] hover:text-[#007CC3] dark:hover:text-[#38BDF8]"
    }`;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isTransparent
          ? "bg-[#0A1F44]/85 backdrop-blur-md border-b border-white/10 text-white"
          : "bg-white/95 dark:bg-[#071226]/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#1E3A6D] text-[#0A1F44] dark:text-[#F4F6FA] shadow-sm"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 focus-ring rounded-md">
          <img
            src={
              isTransparent || theme === "dark"
                ? "/images/brand/databuks-logo-light.png"
                : "/images/brand/databuks-logo.png"
            }
            alt="Databuks Logo"
            width={148}
            height={38}
            className="h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop Mega Menu Triggers */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => setActiveMenu(activeMenu === "services" ? null : "services")}
            onMouseEnter={() => setActiveMenu("services")}
            aria-expanded={activeMenu === "services"}
            className={navLinkClass(pathname.startsWith("/services"))}
          >
            <span>Services</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${
                activeMenu === "services" ? "rotate-180" : ""
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setActiveMenu(activeMenu === "industries" ? null : "industries")}
            onMouseEnter={() => setActiveMenu("industries")}
            aria-expanded={activeMenu === "industries"}
            className={navLinkClass(pathname.startsWith("/industries"))}
          >
            <span>Industries</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${
                activeMenu === "industries" ? "rotate-180" : ""
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setActiveMenu(activeMenu === "insights" ? null : "insights")}
            onMouseEnter={() => setActiveMenu("insights")}
            aria-expanded={activeMenu === "insights"}
            className={navLinkClass(pathname.startsWith("/insights") || pathname.startsWith("/case-studies"))}
          >
            <span>Insights</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${
                activeMenu === "insights" ? "rotate-180" : ""
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setActiveMenu(activeMenu === "about" ? null : "about")}
            onMouseEnter={() => setActiveMenu("about")}
            aria-expanded={activeMenu === "about"}
            className={navLinkClass(pathname === "/about" || pathname === "/products")}
          >
            <span>About</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${
                activeMenu === "about" ? "rotate-180" : ""
              }`}
            />
          </button>

          <Link href="/careers" className={navLinkClass(pathname === "/careers")}>
            Careers
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setActiveMenu(null);
              setSearchOpen((v) => !v);
            }}
            aria-label="Search Databuks"
            className={`p-2 rounded-md transition-colors focus-ring ${
              isTransparent
                ? "text-white/90 hover:text-white hover:bg-white/10"
                : "text-[#0A1F44] dark:text-[#F4F6FA] hover:bg-[#F4F6FA] dark:hover:bg-[#0E1D3B]"
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className={`p-2 rounded-md transition-colors focus-ring ${
              isTransparent
                ? "text-white/90 hover:text-white hover:bg-white/10"
                : "text-[#0A1F44] dark:text-[#F4F6FA] hover:bg-[#F4F6FA] dark:hover:bg-[#0E1D3B]"
            }`}
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => openChat()}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors focus-ring ${
              isTransparent
                ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
                : "border-[#007CC3] text-[#007CC3] dark:text-[#38BDF8] dark:border-[#38BDF8]/50 hover:bg-[#007CC3]/10"
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>Ask Databuks AI</span>
          </button>

          <Link href="/contact" className="btn-warm text-sm py-2 px-4">
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => openChat()}
            aria-label="Open Databuks Assistant"
            className={`p-2 rounded-md border ${
              isTransparent
                ? "border-white/25 text-white"
                : "border-[#CBD5E1] dark:border-[#1E3A6D] text-[#007CC3] dark:text-[#38BDF8]"
            }`}
          >
            <Bot className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`p-2 rounded-md ${
              isTransparent ? "text-white" : "text-[#0A1F44] dark:text-[#F4F6FA]"
            }`}
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className={`p-2 rounded-md ${
              isTransparent ? "text-white" : "text-[#0A1F44] dark:text-[#F4F6FA]"
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panels */}
      {activeMenu && (
        <div
          onMouseLeave={() => setActiveMenu(null)}
          className="hidden lg:block absolute left-0 right-0 top-20 bg-white dark:bg-[#0A1F44] border-b border-[#E2E8F0] dark:border-[#1E3A6D] shadow-enterprise text-[#0A1F44] dark:text-[#F4F6FA]"
        >
          <div className="max-w-[1320px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
            {activeMenu === "services" && (
              <>
                <div className="col-span-4 space-y-2 border-r border-[#E2E8F0] dark:border-[#1E3A6D] pr-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8] mb-3">
                    Data, AI & Search Visibility
                  </p>
                  {enterpriseServices
                    .filter((s) =>
                      ["data-analytics-bi", "ai-ml-solutions", "answer-engine-optimization", "digital-marketing-seo"].includes(
                        s.slug
                      )
                    )
                    .map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="block p-2.5 rounded-lg hover:bg-[#F4F6FA] dark:hover:bg-[#122B5B] transition-colors"
                      >
                        <div className="text-sm font-semibold">{s.name}</div>
                        <div className="text-xs text-[#475569] dark:text-[#CBD5E1] line-clamp-1 mt-0.5">
                          {s.heroSummary}
                        </div>
                      </Link>
                    ))}
                </div>
                <div className="col-span-4 space-y-2 pr-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8] mb-3">
                    Engineering, Cloud & Automation
                  </p>
                  {enterpriseServices
                    .filter((s) =>
                      ["web-app-development", "cloud-data-engineering", "business-automation"].includes(
                        s.slug
                      )
                    )
                    .map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="block p-2.5 rounded-lg hover:bg-[#F4F6FA] dark:hover:bg-[#122B5B] transition-colors"
                      >
                        <div className="text-sm font-semibold">{s.name}</div>
                        <div className="text-xs text-[#475569] dark:text-[#CBD5E1] line-clamp-1 mt-0.5">
                          {s.heroSummary}
                        </div>
                      </Link>
                    ))}
                  <Link
                    href="/products"
                    className="block p-2.5 rounded-lg bg-[#F4F6FA] dark:bg-[#122B5B] hover:bg-[#E2E8F0] dark:hover:bg-[#1D3B75] transition-colors"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <span>Upcoming AI Products</span>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#007CC3] text-white">
                        Soon
                      </span>
                    </div>
                    <div className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-0.5">
                      Sales Agent & Customizable Voice Agent concept previews
                    </div>
                  </Link>
                </div>
                <div className="col-span-4 rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D] bg-[#F4F6FA] dark:bg-[#071226] flex flex-col">
                  <img
                    src="/images/stock/service-aeo.webp"
                    alt="Answer Engine Optimization practice"
                    className="h-40 w-full object-cover"
                  />
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                        <Search className="w-3 h-3" /> Featured Practice
                      </span>
                      <h4 className="text-sm font-bold mt-1">
                        Answer Engine Optimization (AEO)
                      </h4>
                      <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-1">
                        Get your brand discovered and cited across ChatGPT, Perplexity, Gemini, Copilot & Google AI Overviews.
                      </p>
                    </div>
                    <Link
                      href="/services"
                      className="text-xs font-bold text-[#007CC3] dark:text-[#38BDF8] inline-flex items-center gap-1 hover:underline"
                    >
                      <span>View all 7 practices</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </>
            )}

            {activeMenu === "industries" && (
              <>
                <div className="col-span-8 grid grid-cols-2 gap-3">
                  {industriesData.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industries#${ind.slug}`}
                      className="p-3 rounded-lg hover:bg-[#F4F6FA] dark:hover:bg-[#122B5B] transition-colors"
                    >
                      <div className="text-sm font-semibold">{ind.name}</div>
                      <p className="text-xs text-[#475569] dark:text-[#CBD5E1] line-clamp-1 mt-0.5">
                        {ind.headline}
                      </p>
                    </Link>
                  ))}
                </div>
                <div className="col-span-4 rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D] bg-[#F4F6FA] dark:bg-[#071226]">
                  <img
                    src="/images/stock/industry-manufacturing.webp"
                    alt="B2B Manufacturing and Distribution systems"
                    className="h-36 w-full object-cover"
                  />
                  <div className="p-4 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                      Sector Proof
                    </div>
                    <div className="text-sm font-bold">Explore Industry Solutions</div>
                    <Link
                      href="/industries"
                      className="text-xs font-bold text-[#007CC3] dark:text-[#38BDF8] inline-flex items-center gap-1 hover:underline"
                    >
                      <span>View Industries Overview</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </>
            )}

            {activeMenu === "insights" && (
              <>
                <div className="col-span-4 space-y-2 border-r border-[#E2E8F0] dark:border-[#1E3A6D] pr-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8] mb-3">
                    Work & Briefings
                  </p>
                  <Link
                    href="/insights"
                    className="block p-3 rounded-lg hover:bg-[#F4F6FA] dark:hover:bg-[#122B5B]"
                  >
                    <div className="text-sm font-semibold">Latest Insights & Engineering Blog</div>
                    <div className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-0.5">
                      Guides on AEO, grounded RAG, and operational portals
                    </div>
                  </Link>
                  <Link
                    href="/case-studies"
                    className="block p-3 rounded-lg hover:bg-[#F4F6FA] dark:hover:bg-[#122B5B]"
                  >
                    <div className="text-sm font-semibold">Client Case Studies (12)</div>
                    <div className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-0.5">
                      Verified web, app, ERP, and automation deliveries
                    </div>
                  </Link>
                </div>
                <div className="col-span-8 grid grid-cols-2 gap-4">
                  {insightsData.slice(0, 2).map((ins) => (
                    <Link
                      key={ins.slug}
                      href={`/insights/${ins.slug}`}
                      className="group rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D] bg-[#F4F6FA] dark:bg-[#071226] flex flex-col"
                    >
                      <img
                        src={ins.image}
                        alt={ins.imageAlt}
                        className="h-32 w-full object-cover"
                      />
                      <div className="p-4 space-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                          {ins.tag}
                        </span>
                        <h4 className="text-sm font-bold group-hover:text-[#007CC3] line-clamp-2">
                          {ins.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}

            {activeMenu === "about" && (
              <>
                <div className="col-span-8 grid grid-cols-2 gap-4">
                  <Link
                    href="/about"
                    className="p-4 rounded-xl bg-[#F4F6FA] dark:bg-[#122B5B] hover:border-[#007CC3] border border-transparent"
                  >
                    <div className="text-sm font-bold">Our Story & Vision</div>
                    <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-1">
                      Direct engineering partnership headquartered in Nagpur, India — serving clients globally.
                    </p>
                  </Link>
                  <Link
                    href="/case-studies"
                    className="p-4 rounded-xl bg-[#F4F6FA] dark:bg-[#122B5B] hover:border-[#007CC3] border border-transparent"
                  >
                    <div className="text-sm font-bold">Delivered Client Portfolio</div>
                    <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-1">
                      Review live portals, marketplaces, ERPs, and apps built by DataBuks.
                    </p>
                  </Link>
                  <Link
                    href="/products"
                    className="p-4 rounded-xl bg-[#F4F6FA] dark:bg-[#122B5B] hover:border-[#007CC3] border border-transparent"
                  >
                    <div className="text-sm font-bold">Upcoming In-House Products</div>
                    <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-1">
                      Sales Agent and Customizable Voice Agent currently in R&D.
                    </p>
                  </Link>
                  <Link
                    href="/contact"
                    className="p-4 rounded-xl bg-[#F4F6FA] dark:bg-[#122B5B] hover:border-[#007CC3] border border-transparent"
                  >
                    <div className="text-sm font-bold">Schedule a Consultation</div>
                    <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-1">
                      Fixed-scope written estimates discussed cleanly in English or Hindi.
                    </p>
                  </Link>
                </div>
                <div className="col-span-4 rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3A6D]">
                  <img
                    src="/images/stock/enterprise-office.webp"
                    alt="Databuks engineering planning studio"
                    className="h-full w-full object-cover min-h-[160px]"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Search Drawer Overlay */}
      {searchOpen && (
        <div className="border-t border-[#E2E8F0] dark:border-[#1E3A6D] bg-white dark:bg-[#0A1F44] text-[#0A1F44] dark:text-[#F4F6FA] shadow-enterprise">
          <div className="max-w-[840px] mx-auto px-4 py-6 space-y-4">
            <div className="flex items-center gap-3">
              <Search className="w-5 h-5 text-[#007CC3]" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services (AEO, BI, AI), industries, case studies, or insights..."
                className="w-full bg-transparent text-base outline-none placeholder:text-[#64748B]"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 rounded-md hover:bg-[#F4F6FA] dark:hover:bg-[#122B5B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {searchQuery.trim() && (
              <div className="border-t border-[#E2E8F0] dark:border-[#1E3A6D] pt-3 divide-y divide-[#E2E8F0] dark:divide-[#1E3A6D]">
                {searchResults.length === 0 ? (
                  <p className="text-sm text-[#475569] dark:text-[#CBD5E1] py-2">
                    No direct matches found. Try asking{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        openChat(searchQuery);
                      }}
                      className="text-[#007CC3] dark:text-[#38BDF8] font-semibold underline"
                    >
                      Databuks Assistant
                    </button>
                    .
                  </p>
                ) : (
                  searchResults.map((r) => (
                    <Link
                      key={r.href}
                      href={r.href}
                      className="flex items-center justify-between py-2.5 hover:text-[#007CC3] dark:hover:text-[#38BDF8]"
                    >
                      <span className="text-sm font-medium">{r.title}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-[#F4F6FA] dark:bg-[#122B5B] font-semibold">
                        {r.type}
                      </span>
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-[#071226] border-t border-[#E2E8F0] dark:border-[#1E3A6D] text-[#0A1F44] dark:text-[#F4F6FA] max-h-[80vh] overflow-y-auto px-5 py-6 space-y-5">
          <div className="space-y-1">
            <Link href="/" className="block py-2 text-base font-semibold">
              Home
            </Link>
            <Link href="/services" className="block py-2 text-base font-semibold">
              Services (All 7 Practices)
            </Link>
            <div className="pl-3 space-y-1.5 pb-2 border-l border-[#E2E8F0] dark:border-[#1E3A6D]">
              {enterpriseServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="block py-1 text-sm text-[#475569] dark:text-[#CBD5E1]"
                >
                  {s.shortName}
                </Link>
              ))}
            </div>
            <Link href="/industries" className="block py-2 text-base font-semibold">
              Industries
            </Link>
            <Link href="/case-studies" className="block py-2 text-base font-semibold">
              Case Studies
            </Link>
            <Link href="/insights" className="block py-2 text-base font-semibold">
              Insights & Blog
            </Link>
            <Link href="/products" className="block py-2 text-base font-semibold">
              AI Products (Coming soon)
            </Link>
            <Link href="/about" className="block py-2 text-base font-semibold">
              About Us
            </Link>
            <Link href="/careers" className="block py-2 text-base font-semibold">
              Careers
            </Link>
          </div>
          <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E3A6D] flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openChat();
              }}
              className="btn-electric w-full justify-center"
            >
              <Bot className="w-4 h-4" />
              <span>Ask Databuks AI</span>
            </button>
            <Link href="/contact" className="btn-warm w-full justify-center">
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
