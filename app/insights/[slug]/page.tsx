import type { Metadata } from "next";
import { getInsightAction } from "@/app/actions/insights";
import InsightsDetails from "@/component/insights/InsightsDetails";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await getInsightAction(slug);

  if (!res.ok || !res.data) {
    return { title: "Insight not found" };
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
  return <InsightsDetails />;
};

export default page;
