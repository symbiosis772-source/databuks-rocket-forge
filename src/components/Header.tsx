import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import logoDark from "@/assets/brand/databuks-logo.png";
import { siteConfig } from "@/config/siteConfig";
import { useInquiry } from "@/context/InquiryContext";
import { Paper } from "@/components/ui/paper";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ChevronDown } from "lucide-react";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { openInquiry } = useInquiry();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const services = siteConfig.navigation.find((item) => item.hasDropdown)?.items || [];

  const isHomeActive = location.pathname === "/" || location.pathname === "/home";
  const isServicesActive = location.pathname.startsWith("/services");
  const isAiSolutionsActive = location.pathname === "/ai-solutions";
  const isProductsActive = location.pathname === "/products";
  const isWorkActive = location.pathname.startsWith("/portfolio");
  const isAboutActive = location.pathname === "/about";

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center px-3 py-1.5 text-[15px] font-hand font-bold transition-colors whitespace-nowrap rounded-sm ${
      active
        ? "ll-swipe text-ink"
        : "text-ink-soft hover:text-ink hover:ll-swipe"
    }`;

  return (
    <div className="sticky top-0 z-50 px-3 sm:px-6 pt-3 pb-1 transition-all duration-200">
      <Paper
        as="header"
        stock="slip"
        tilt={false}
        shadow={isScrolled ? "card" : "slip"}
        seed="databuks-header"
        className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 focus-ring rounded-sm pr-1"
          aria-label="DataBuks Home"
        >
          <img
            src={logoDark}
            alt="DataBuks"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        {/* Centered Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          <Link
            to="/"
            className={navLinkClass(isHomeActive)}
            aria-current={isHomeActive ? "page" : undefined}
          >
            Home
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-[15px] font-hand font-bold rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                isServicesActive
                  ? "ll-swipe text-ink"
                  : "text-ink-soft hover:text-ink hover:ll-swipe"
              }`}
              aria-expanded={servicesDropdownOpen}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesDropdownOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px] z-50">
                <Paper
                  stock="card"
                  tape="top"
                  tapeKind="masking"
                  tilt={0.3}
                  seed="nav-services-card"
                  className="p-2.5 space-y-1"
                >
                  {services.map((sub) => {
                    const active = location.pathname === sub.path;
                    return (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className={`block px-3 py-2 rounded-sm transition-colors ${
                          active
                            ? "ll-swipe text-ink font-bold"
                            : "text-ink hover:ll-swipe"
                        }`}
                      >
                        <div className="text-[15px] font-bold text-ink">{sub.name}</div>
                        <div className="text-xs text-ink-muted line-clamp-1">
                          {sub.description}
                        </div>
                      </Link>
                    );
                  })}
                  <div className="pt-2 mt-1 border-t border-dashed border-pencil-mark flex items-center justify-between px-2">
                    <Link
                      to="/services"
                      className="text-xs font-bold text-link hover:underline inline-flex items-center gap-1"
                    >
                      All Services
                      <Icon name="arrow-right" size={13} />
                    </Link>
                    <Link
                      to="/pricing"
                      className="text-xs font-bold text-ink-muted hover:text-ink underline"
                    >
                      How pricing works
                    </Link>
                  </div>
                </Paper>
              </div>
            )}
          </div>

          <Link
            to="/ai-solutions"
            className={navLinkClass(isAiSolutionsActive)}
            aria-current={isAiSolutionsActive ? "page" : undefined}
          >
            AI Solutions
          </Link>

          <Link
            to="/products"
            className={`${navLinkClass(isProductsActive)} gap-1.5`}
            aria-current={isProductsActive ? "page" : undefined}
          >
            <span>Products</span>
            <Badge tone="sky" size="sm">
              New
            </Badge>
          </Link>

          <Link
            to="/portfolio"
            className={navLinkClass(isWorkActive)}
            aria-current={isWorkActive ? "page" : undefined}
          >
            Work
          </Link>

          <Link
            to="/about"
            className={navLinkClass(isAboutActive)}
            aria-current={isAboutActive ? "page" : undefined}
          >
            About
          </Link>
        </nav>

        {/* Right Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            size="sm"
            onClick={() => openInquiry("Website Development")}
            className="hidden sm:inline-flex"
          >
            <span>Discuss Your Project</span>
            <Icon name="arrow-right" />
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => openInquiry("Website Development")}
            className="sm:hidden"
          >
            <span>Enquire</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden"
            aria-label="Open menu"
          >
            <Icon name="menu" />
          </Button>
        </div>
      </Paper>

      {/* Mobile Navigation Sheet */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="right" className="w-[88vw] max-w-sm">
          <SheetHeader>
            <SheetTitle className="font-script text-3xl text-ink flex items-center gap-2">
              DataBuks Menu
            </SheetTitle>
          </SheetHeader>
          <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile navigation">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 text-lg font-bold rounded-sm ${isHomeActive ? "ll-swipe" : "hover:ll-swipe"}`}
            >
              Home
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 text-lg font-bold rounded-sm ${isServicesActive ? "ll-swipe" : "hover:ll-swipe"}`}
            >
              Services
            </Link>
            <div className="ps-4 flex flex-col gap-1 border-s-2 border-dashed border-pencil-mark ms-3">
              {services.map((sub) => (
                <Link
                  key={sub.path}
                  to={sub.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-2 py-1 text-sm font-hand text-ink-soft hover:text-ink"
                >
                  {sub.name}
                </Link>
              ))}
            </div>
            <Link
              to="/ai-solutions"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 text-lg font-bold rounded-sm ${isAiSolutionsActive ? "ll-swipe" : "hover:ll-swipe"}`}
            >
              AI Solutions
            </Link>
            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 text-lg font-bold rounded-sm flex items-center justify-between ${isProductsActive ? "ll-swipe" : "hover:ll-swipe"}`}
            >
              <span>Products</span>
              <Badge tone="sky" size="sm">New</Badge>
            </Link>
            <Link
              to="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 text-lg font-bold rounded-sm ${isWorkActive ? "ll-swipe" : "hover:ll-swipe"}`}
            >
              Work
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 text-lg font-bold rounded-sm ${isAboutActive ? "ll-swipe" : "hover:ll-swipe"}`}
            >
              About
            </Link>
            <Link
              to="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-lg font-bold rounded-sm hover:ll-swipe"
            >
              Pricing
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-lg font-bold rounded-sm hover:ll-swipe"
            >
              Contact
            </Link>
          </nav>
          <div className="mt-8 pt-4 border-t border-dashed border-pencil-mark">
            <Button
              type="button"
              size="lg"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                openInquiry("Website Development");
              }}
            >
              <span>Discuss Your Project</span>
              <Icon name="arrow-right" />
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default Header;
