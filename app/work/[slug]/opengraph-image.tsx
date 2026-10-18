import { ImageResponse } from "next/og";
import {
  getPortfolioAction,
  type PortfolioCategoryRef,
} from "@/app/actions/portfolio";
import { ProjectOgImage } from "./shared-project-og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await getPortfolioAction(slug);
  const portfolio = res.ok ? res.data : null;

  const title = portfolio?.title || "QuiteSolution — Project";
  const category =
    portfolio?.category.find(
      (item): item is PortfolioCategoryRef => typeof item !== "string",
    )?.name || "Featured Project";

  return new ImageResponse(
    (
      <ProjectOgImage
        title={title}
        category={category}
        imageUrl={portfolio?.featureImage}
      />
    ),
    { ...size },
  );
}
