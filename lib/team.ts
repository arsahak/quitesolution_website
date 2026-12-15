import arSahakPhoto from "@/public/ar-sahak-about.jpg";
import type { StaticImageData } from "next/image";

export type TeamMember = {
  name: string;
  role: string;
  /** Short role label for the chip, e.g. "CEO". Defaults to the role. */
  tag?: string;
  bio: string;
  /** Members without a photo show their initials. */
  photo?: StaticImageData;
  linkedin?: string;
};

/** The QuiteSolution team, shown on the About page. The first member is featured. */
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
    name: "Sianur Islahi",
    role: "Chief Operating Officer",
    tag: "COO",
    bio: "Keeps projects, people and processes running smoothly, so every release lands on time and on budget.",
  },
  {
    name: "Ariful Rahaman",
    role: "Software Engineer",
    tag: "Engineering",
    bio: "Builds fast, reliable web apps and the systems behind them.",
  },
  {
    name: "Salauddin Sopon",
    role: "UI/UX Designer",
    tag: "Design",
    bio: "Turns ideas into clear, friendly interfaces people enjoy using.",
  },
  {
    name: "Shams Molla",
    role: "Marketing Executive",
    tag: "Marketing",
    bio: "Plans the campaigns that help our clients' products find their market.",
  },
  {
    name: "Annisha Tawsin",
    role: "Human Resources",
    tag: "HR",
    bio: "Looks after our people, hiring and culture, so the team can do its best work.",
  },
];

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
