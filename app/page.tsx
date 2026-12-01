import type { Metadata } from "next";
import About from "@/component/home/About";
import Achievements from "@/component/home/Achievements";
import Expertise from "@/component/home/Expertise";
import Hero from "@/component/home/Hero";
import Insights from "@/component/home/Insights";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const page = () => {
  return (
    <div>
      <Hero />
      <About />
      <Expertise />
      <Achievements />
      <Insights />
    </div>
  );
};

export default page;
