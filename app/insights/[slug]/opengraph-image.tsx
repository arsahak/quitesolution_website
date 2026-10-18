import { ImageResponse } from "next/og";
import {
  getInsightAction,
  type InsightCategoryRef,
} from "@/app/actions/insights";
import { InsightOgImage } from "./shared-insight-og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await getInsightAction(slug);
  const insight = res.ok ? res.data : null;

  const title = insight?.title || "QuiteSolution — Insight";
  const category =
    insight?.category.find(
      (item): item is InsightCategoryRef => typeof item !== "string",
    )?.name || "Insight";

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
