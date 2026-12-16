import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import HomeHero from "@/components/home/HomeHero";
import HomeServices from "@/components/home/HomeServices";
import HomeAiSection from "@/components/home/HomeAiSection";
import HomeProductsSection from "@/components/home/HomeProductsSection";
import WorkInvitation from "@/components/home/WorkInvitation";
import ProcessSection from "@/components/home/ProcessSection";
import FaqSection from "@/components/home/FaqSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export const Home: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash === "#products") {
      navigate("/products", { replace: true });
    }
  }, [location.hash, navigate]);

  return (
    <>
      <Helmet>
        <title>DataBuks — Websites, Apps &amp; AI That Work Together</title>
        <meta
          name="description"
          content="DataBuks builds websites, custom software and AI workflows for businesses worldwide. Based in Nagpur, India. Working worldwide."
        />
        <link rel="canonical" href="https://databuks.org/" />
      </Helmet>

      <main className="min-h-screen bg-[#FAFAFC] text-[#0F172A]">
        {/* 1. Ambient Hero & Floating Glassmorphic Showcase */}
        <HomeHero />

        {/* 2. Four Services Bento Grid */}
        <HomeServices />

        {/* 3. Interactive AI Solutions Showcase */}
        <HomeAiSection />

        {/* 4. Flagship Products Section */}
        <HomeProductsSection />

        {/* 5. Selected Work / Portfolio Bento */}
        <WorkInvitation />

        {/* 6. About, Global Presence & 4-Step Process */}
        <ProcessSection />

        {/* 7. Useful FAQs */}
        <FaqSection />

        {/* 8. Final Enquiry CTA */}
        <FinalCtaSection />
      </main>
    </>
  );
};

export default Home;
