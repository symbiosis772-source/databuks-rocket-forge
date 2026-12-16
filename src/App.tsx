import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./context/ThemeContext";
import { InquiryProvider } from "./context/InquiryContext";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ProjectInquiryDrawer from "./components/inquiry/ProjectInquiryDrawer";

import Home from "./pages/Home";
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const ServiceDetailPage = lazy(() => import("./pages/services/ServiceDetailPage"));
const AiSolutions = lazy(() => import("./pages/AiSolutions"));
const Products = lazy(() => import("./pages/Products"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const CaseStudyDetail = lazy(() => import("./pages/CaseStudyDetail"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <InquiryProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Header />
            <Suspense
              fallback={
                <div className="min-h-screen bg-[#FAFAFC] flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full border-2 border-[#2563EB] border-t-transparent animate-spin" />
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Navigate to="/" replace />} />
                <Route path="/products" element={<Products />} />
                <Route path="/ai-solutions" element={<AiSolutions />} />
                <Route path="/services" element={<Services />} />
                <Route
                  path="/services/website-development"
                  element={<ServiceDetailPage forcedSlug="website-development" />}
                />
                <Route
                  path="/services/app-software-development"
                  element={<ServiceDetailPage forcedSlug="app-software-development" />}
                />
                <Route
                  path="/services/business-automation"
                  element={<ServiceDetailPage forcedSlug="business-automation" />}
                />
                <Route
                  path="/services/ai-agents"
                  element={<ServiceDetailPage forcedSlug="ai-agents" />}
                />
                <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/portfolio/:slug" element={<CaseStudyDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <Footer />
            <WhatsAppButton />
            <ProjectInquiryDrawer />
          </BrowserRouter>
        </TooltipProvider>
      </InquiryProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
