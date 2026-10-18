import type { Metadata } from "next";
import PortfolioList from "@/component/work/PortfolioList";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore projects built by QuiteSolution — SaaS platforms, AI and RAG-powered assistants, workflow automation, and web and mobile apps.",
  alternates: {
    canonical: "/work",
  },
};

const page = () => {
  return (
    <div>
      <PortfolioList />
    </div>
  );
};

export default page;
