import type { Metadata } from "next";
import ContactHero from "@/component/contact/ContactHero";
import ContactMap from "@/component/contact/ContactMap";
import LetsTalk from "@/component/home/ Letstalk";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell QuiteSolution about your project — software, AI, design, marketing or product sourcing. We'll reply with a clear plan and next step.",
  alternates: {
    canonical: "/contact",
  },
};

const page = () => {
  return (
    <div className="bg-white">
      <ContactHero />
      <LetsTalk />
      <ContactMap />
    </div>
  );
};

export default page;
