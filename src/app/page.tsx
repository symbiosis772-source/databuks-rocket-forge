import type { Metadata } from "next";
import { EnterpriseHero } from "@/components/home/EnterpriseHero";
import { HomeSections } from "@/components/home/HomeSections";

export const metadata: Metadata = {
  title: "Databuks — Software Engineering, Data Analytics, Applied AI & AEO Studio",
  description:
    "DataBuks builds scalable web applications, operational dashboards, RAG AI workflows, automation pipelines, and Answer Engine Optimization (AEO) systems for businesses worldwide.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <EnterpriseHero />
      <HomeSections />
    </>
  );
}
