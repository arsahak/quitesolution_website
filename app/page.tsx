import type { Metadata } from "next";
import About from "@/component/home/About";
import Achievements from "@/component/home/Achievements";
import Expertise from "@/component/home/Expertise";
import Faq from "@/component/home/Faq";
import Hero from "@/component/home/Hero";
import Insights from "@/component/home/Insights";
import Newsletter from "@/component/home/Newsletter";
import Process from "@/component/home/Process";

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
      <Process />
      <Achievements />
      <Insights />
      <Faq />
      <Newsletter />
    </div>
  );
};

export default page;
