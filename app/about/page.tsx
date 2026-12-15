import type { Metadata } from "next";
import AboutCta from "@/component/about/AboutCta";
import AboutHero from "@/component/about/AboutHero";
import AboutOffer from "@/component/about/AboutOffer";
import AboutStory from "@/component/about/AboutStory";
import AboutTeam from "@/component/about/AboutTeam";
import AboutValues from "@/component/about/AboutValues";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet QuiteSolution, a Dhaka-based team of designers, engineers and marketers. One team to build, grow and source what's next for your business.",
  alternates: {
    canonical: "/about",
  },
};

const page = () => {
  return (
    <div>
      <AboutHero />
      <AboutStory />
      <AboutTeam />
      <AboutValues />
      <AboutOffer />
      <AboutCta />
    </div>
  );
};

export default page;
