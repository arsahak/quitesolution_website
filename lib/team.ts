import arSahakPhoto from "@/public/assets/team/ar-sahak.jpg";
import aminAhashanIslahiPhoto from "@/public/assets/team/amin-ahashan-islahi.jpg";
import afsanaBinteRahmanPhoto from "@/public/assets/team/afsana-binte-rahman.webp";
import abuKawsarPhoto from "@/public/assets/team/abu-kawsar.webp";
import atiurRahmanPhoto from "@/public/assets/team/atiur-rahman.webp";
import mdAlamgirIslamPhoto from "@/public/assets/team/md-alamgir-islam.webp";
import salhauddinSoponPhoto from "@/public/assets/team/salhauddin-sopon.webp";
import shamsImranPhoto from "@/public/assets/team/shams-imran.webp";
import sohelRanaPhoto from "@/public/assets/team/sohel-rana.webp";
import type { StaticImageData } from "next/image";

export type TeamMember = {
  name: string;
  role: string;
  /** Short role label for the chip, e.g. "CEO". Defaults to the role. */
  tag?: string;
  bio: string;
  /**
   * Portrait photo, imported from /public/assets/team, named after the member (e.g. `@/public/assets/team/shams-imran.webp`).
   * Best as a 4:5 portrait, at least 800×1000, face in the upper half. Members without a photo show an avatar.
   */
  photo?: StaticImageData;
  linkedin?: string;
};

/** The QuiteSolution team, shown on the About page in this order. */
export const team: TeamMember[] = [
  {
    name: "AR Sahak",
    role: "Founder & Chief Executive Officer",
    tag: "CEO",
    bio: "Sets the direction for QuiteSolution and works closely with every client, from the first call to launch and beyond.",
    photo: arSahakPhoto,
    linkedin: "https://www.linkedin.com/in/arsahak",
  },
  {
    name: "Md Alamgir Islam",
    role: "Overseas Business Development Manager",
    tag: "Business Development",
    bio: "Builds relationships with clients and partners abroad, and brings new overseas projects to the team.",
    photo: mdAlamgirIslamPhoto,
    linkedin: "https://www.linkedin.com/in/md-alamgir-islam-b8b4252b4",
  },
  {
    name: "Amin Ahashan Islahi",
    role: "Chief Operating Officer",
    tag: "COO",
    bio: "Keeps projects, people and processes running smoothly, so every release lands on time and on budget.",
    photo: aminAhashanIslahiPhoto,
  },
  {
    name: "Abu Kawsar",
    role: "Product Engineer",
    tag: "Product",
    bio: "Shapes features from idea to release, balancing what users need with what the team can build well.",
    photo: abuKawsarPhoto,
  },
  {
    name: "Atiur Rahman",
    role: "Software Engineer",
    tag: "Engineering",
    bio: "Builds fast, reliable web apps and the systems behind them.",
    photo: atiurRahmanPhoto,
  },
  {
    name: "Salhauddin Sopon",
    role: "UI/UX Designer",
    tag: "Design",
    bio: "Turns ideas into clear, friendly interfaces people enjoy using.",
    photo: salhauddinSoponPhoto,
  },
  {
    name: "Shams Imran",
    role: "Marketing Executive",
    tag: "Marketing",
    bio: "Plans the campaigns that help our clients' products find their market.",
    photo: shamsImranPhoto,
  },
  {
    name: "Afsana Binte Rahman",
    role: "Data Analyst",
    tag: "Data",
    bio: "Researches e-commerce markets and product listings, and turns what she finds into content and catalogues that sell.",
    photo: afsanaBinteRahmanPhoto,
  },
  {
    name: "Sohel Rana",
    role: "Online Operations Executive",
    tag: "Operations",
    bio: "Keeps our online accounts, tools and payments in order, so the team always knows where everything is.",
    photo: sohelRanaPhoto,
  },
  {
    name: "Annisha Tawsin",
    role: "Human Resources",
    tag: "HR",
    bio: "Looks after our people, hiring and culture, so the team can do its best work.",
  },
];
