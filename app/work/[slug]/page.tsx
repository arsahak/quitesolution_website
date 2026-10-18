import type { Metadata } from "next";
import { getPortfolioAction } from "@/app/actions/portfolio";
import PortfolioDetails from "@/component/work/PortfolioDetails";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await getPortfolioAction(slug);

  if (!res.ok || !res.data) {
    return { title: "Project not found" };
  }

  const { title, shortDescription } = res.data;

  return {
    title,
    description: shortDescription,
    openGraph: {
      title,
      description: shortDescription,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: shortDescription,
    },
  };
}

const page = () => {
  return (
    <div>
      <PortfolioDetails />
    </div>
  );
};

export default page;
