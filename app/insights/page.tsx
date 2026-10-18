import type { Metadata } from "next";
import InsightsList from "@/component/insights/InsightsList";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Notes from the QuiteSolution team on full-stack development, AI and RAG systems, and building production-ready software.",
  alternates: {
    canonical: "/insights",
  },
};

const page = () => {
  return <InsightsList />;
};

export default page;
