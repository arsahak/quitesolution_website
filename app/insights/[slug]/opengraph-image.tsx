import { ImageResponse } from "next/og";
import {
  getInsightAction,
  type InsightCategoryRef,
} from "@/app/actions/insights";
import { getSampleInsight } from "@/lib/sampleInsights";
import { InsightOgImage } from "./shared-insight-og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sample = getSampleInsight(slug);
  const res = sample ? null : await getInsightAction(slug);
  const insight = res?.ok ? res.data : null;

  const title = sample?.title || insight?.title || "QuiteSolution — Insight";
  const category =
    sample?.category ||
    insight?.category.find(
      (item): item is InsightCategoryRef => typeof item !== "string",
    )?.name ||
    "Insight";

  return new ImageResponse(
    (
      <InsightOgImage
        title={title}
        category={category}
        imageUrl={insight?.featureImage}
      />
    ),
    { ...size },
  );
}
