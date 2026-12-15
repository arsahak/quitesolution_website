import type { Metadata } from "next";
import Newsletter from "@/component/home/Newsletter";
import InsightsHero from "@/component/insights/InsightsHero";
import InsightsList from "@/component/insights/InsightsList";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "The QuiteSolution blog: guides, lessons and ideas from our team on software, AI, design and growth.",
  alternates: {
    canonical: "/insights",
  },
};

const page = () => {
  return (
    <div className="bg-home-paper">
      <InsightsHero />
      <InsightsList />
      <Newsletter />
    </div>
  );
};

export default page;
