import {
  LuBadgeCheck,
  LuClipboardList,
  LuCodeXml,
  LuLayers,
  LuMegaphone,
  LuMessageCircle,
  LuPalette,
  LuRefreshCw,
  LuRocket,
  LuShieldCheck,
  LuUserPlus,
  LuUsers,
  LuWrench,
} from "react-icons/lu";
import {
  SiDocker,
  SiFigma,
  SiFlutter,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import type { ServicePage } from ".";

export const teamServices: ServicePage[] = [
  {
    slug: "dedicated-teams",
    title: "Dedicated Teams",
    group: "Teams",
    meta: {
      title: "Dedicated Teams & Staff Augmentation",
      description:
        "Hire dedicated developers, designers and marketers from QuiteSolution — outsourced teams and staff augmentation that work as part of your team.",
    },
    hero: {
      title: "Senior people who join your team",
      highlight: "when you need them.",
      description:
        "Hire dedicated developers, designers and marketers who work as part of your team — without the cost and time of hiring.",
      highlights: ["Vetted talent", "Quick start", "Scale up or down", "Your tools, your process"],
    },
    offerings: {
      heading: { main: "Flexible teams", muted: "for every kind of project." },
      description: "Add one specialist or a whole team, for a few months or for years.",
      items: [
        { title: "Dedicated developers", description: "Front-end, back-end, full-stack and mobile developers.", icon: LuCodeXml },
        { title: "Full product teams", description: "Developers, designers, QA and a project lead together.", icon: LuUsers },
        { title: "Staff augmentation", description: "Fill skill gaps in your existing team.", icon: LuUserPlus },
        { title: "UI/UX designers", description: "Designers who work inside your product team.", icon: LuPalette },
        { title: "QA & testing", description: "Manual and automated testers for reliable releases.", icon: LuBadgeCheck },
        { title: "Marketing specialists", description: "SEO, ads and content experts on demand.", icon: LuMegaphone },
      ],
    },
    included: {
      heading: { main: "Every team comes with", muted: "the support to deliver." },
      items: [
        { title: "Vetted professionals", description: "People checked for skills and fit.", icon: LuBadgeCheck },
        { title: "Quick start", description: "Get going without a long hiring process.", icon: LuRocket },
        { title: "Flexible scaling", description: "Grow or shrink the team as your needs change.", icon: LuLayers },
        { title: "Project management", description: "A lead who keeps the work on track.", icon: LuClipboardList },
        { title: "Daily communication", description: "Stand-ups and updates on your channels.", icon: LuMessageCircle },
        { title: "Your tools", description: "We work in your Jira, Slack, GitHub and more.", icon: LuWrench },
        { title: "NDA & IP protection", description: "Your code and ideas stay yours.", icon: LuShieldCheck },
        { title: "Easy replacement", description: "If someone isn't the right fit, we find a better match.", icon: LuRefreshCw },
      ],
    },
    process: [
      {
        title: "Share your needs",
        description: "Tell us the roles, skills and how long you need them.",
        deliverables: ["Role brief", "Skills", "Team size"],
      },
      {
        title: "Meet the team",
        description: "We suggest matching people and you interview them.",
        deliverables: ["Profiles", "Interviews"],
      },
      {
        title: "Onboard",
        description: "The team joins your tools and gets to know your product.",
        deliverables: ["Access", "Process", "Kick-off"],
      },
      {
        title: "Deliver & scale",
        description: "Work starts, with regular check-ins and easy scaling.",
        deliverables: ["Regular updates", "Reviews", "Scaling"],
      },
    ],
    stack: {
      title: "Skills across modern technology.",
      items: [
        { name: "React", icon: SiReact },
        { name: "Next.js", icon: SiNextdotjs },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Python", icon: SiPython },
        { name: "Flutter", icon: SiFlutter },
        { name: "Docker", icon: SiDocker },
        { name: "Figma", icon: SiFigma },
      ],
    },
    faqs: [
      {
        question: "How is a dedicated team different from a project?",
        answer:
          "With a project, we deliver an agreed scope. With a dedicated team, the people work as part of your team on your priorities, and you lead the day-to-day work.",
      },
      {
        question: "How quickly can a team start?",
        answer:
          "Usually soon after we agree on the roles, depending on the skills you need. We share profiles quickly so you can interview.",
      },
      {
        question: "Can I interview the people first?",
        answer: "Yes. You review profiles and interview candidates before they join.",
      },
      {
        question: "What hours do they work?",
        answer:
          "We're available 24/7 and can match your working hours, with daily updates through your preferred tools.",
      },
      {
        question: "Can I scale the team up or down?",
        answer: "Yes. You can add or reduce people as your needs change.",
      },
      {
        question: "Who owns the work?",
        answer: "You do. Everything the team builds belongs to you, protected by NDA and IP agreements.",
      },
    ],
    related: ["Software Development", "Web Design & Development", "Mobile App Development", "UI/UX Design"],
  },
];
