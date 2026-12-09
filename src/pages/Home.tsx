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
        <title>DataBuks — Thoughtful Websites, Apps and AI for Your Business</title>
        <meta
          name="description"
          content="We build websites, custom software and AI-powered workflows for businesses and founders worldwide. Based in Nagpur, India. Working worldwide."
        />
        <link rel="canonical" href="https://databuks.org/" />
      </Helmet>

      <main className="min-h-screen bg-[#FBF3EB] dark:bg-[#191214] text-[#302125] dark:text-[#FFF5EE] transition-colors duration-200">
        {/* 1. Editorial Hero */}
        <HomeHero />

        {/* 2. Four Services */}
        <HomeServices />

        {/* 3. Business Problems and Solutions */}
        <ProblemSolutionSection />

        {/* 4. AI Capabilities Preview */}
        <HomeAiSection />

        {/* 5. Short Delivery Process */}
        <ProcessSection />

        {/* 6. Portfolio Invitation */}
        <WorkInvitation />

        {/* 7. Five Useful FAQs */}
        <FaqSection />

        {/* 8. Deep Maroon Closing CTA */}
        <FinalCtaSection />
      </main>
    </>
  );
};

export default Home;
