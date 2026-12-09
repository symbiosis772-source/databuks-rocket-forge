import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import HomeHero from "@/components/home/HomeHero";
import HomeServices from "@/components/home/HomeServices";
import ProblemSolutionSection from "@/components/home/ProblemSolutionSection";
import HomeAiSection from "@/components/home/HomeAiSection";
import ProcessSection from "@/components/home/ProcessSection";
import WorkInvitation from "@/components/home/WorkInvitation";
import FaqSection from "@/components/home/FaqSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export const Home: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Backward-compatibility redirect for external links pointing to /#products
  useEffect(() => {
    if (location.hash === "#products") {
      navigate("/products", { replace: true });
    }
  }, [location.hash, navigate]);

  return (
    <>
      <Helmet>
        <title>DataBuks — Websites, Apps and AI for Your Business</title>
        <meta
          name="description"
          content="We build websites, custom software, RAG systems and automated workflows for businesses and founders worldwide. Based in Nagpur, India. Working worldwide."
        />
        <link rel="canonical" href="https://databuks.org/" />
      </Helmet>

      <main className="min-h-screen bg-[#F7F9FF] dark:bg-[#080C18] text-[#15203A] dark:text-[#F4F7FF] transition-colors duration-200">
        {/* 1. Hero with Dimensional Connected-Software Artwork */}
        <HomeHero />

        {/* 2. Services in Balanced 2x2 Grid */}
        <HomeServices />

        {/* 3. Business Problem -> Solution Interactive Feature */}
        <ProblemSolutionSection />

        {/* 4. AI Capabilities Feature */}
        <HomeAiSection />

        {/* 5. Compact Delivery Process */}
        <ProcessSection />

        {/* 6. Portfolio Invitation */}
        <WorkInvitation />

        {/* 7. Five Useful FAQs */}
        <FaqSection />

        {/* 8. Final Enquiry CTA */}
        <FinalCtaSection />
      </main>
    </>
  );
};

export default Home;
