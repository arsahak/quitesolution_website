import type { Metadata } from "next";
import { getInsightAction } from "@/app/actions/insights";
import InsightsDetails from "@/component/insights/InsightsDetails";
import SampleInsightArticle from "@/component/insights/SampleInsightArticle";
import { getSampleInsight } from "@/lib/sampleInsights";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const sample = getSampleInsight(slug);
  if (sample) {
    return {
      title: sample.title,
      description: sample.description,
      alternates: { canonical: `/insights/${sample.slug}` },
      openGraph: {
        title: sample.title,
        description: sample.description,
        type: "article",
        publishedTime: sample.date,
      },
      twitter: {
        card: "summary_large_image",
        title: sample.title,
        description: sample.description,
      },
    };
  }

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

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const sample = getSampleInsight(slug);

  return sample ? <SampleInsightArticle insight={sample} /> : <InsightsDetails />;
};

export default page;
