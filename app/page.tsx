import type { Metadata } from "next";
import About from "@/component/home/About";
import Expertise from "@/component/home/Expertise";
import Hero from "@/component/home/Hero";
import Insights from "@/component/home/Insights";
import LetsTalk from "@/component/home/ Letstalk";
import Process from "@/component/home/Process";
import Testimonials from "@/component/home/Testimonials";
import Work from "@/component/home/Work";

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
      <Work />
      <Process />
      <Testimonials />
      <Insights />
      <LetsTalk />
    </div>
  );
};

export default page;
