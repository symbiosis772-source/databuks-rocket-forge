import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import HomeHero from "@/components/home/HomeHero";
import HomeServices from "@/components/home/HomeServices";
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
        <title>DataBuks — Websites, Apps and AI That Work Together</title>
        <meta
          name="description"
          content="DataBuks builds websites, custom software and AI workflows for businesses worldwide. Based in Nagpur, India. Working worldwide."
        />
        <link rel="canonical" href="https://databuks.org/" />
      </Helmet>

      <main className="min-h-screen bg-[#F8EDE4] dark:bg-[#1C1117] text-[#2B191F] dark:text-[#FFF1E8] transition-colors duration-200">
        {/* 1. Split Editorial & Cinematic 3D Artwork Hero */}
        <HomeHero />

        {/* 2. Four Open Service Rows */}
        <HomeServices />

        {/* 3. Full-Width Deep Wine AI Feature Band */}
        <HomeAiSection />

        {/* 4. Understand -> Plan -> Build -> Launch */}
        <ProcessSection />

        {/* 5. Compact Invitation to View Real Client Work */}
        <WorkInvitation />

        {/* 6. Useful FAQs */}
        <FaqSection />

        {/* 7. Clear Project Enquiry */}
        <FinalCtaSection />
      </main>
    </>
  );
};

export default Home;
