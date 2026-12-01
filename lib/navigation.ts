import type { IconType } from "react-icons";
import {
  LuBrainCircuit,
  LuCodeXml,
  LuGlobe,
  LuLayers,
  LuMegaphone,
  LuPackageSearch,
  LuPalette,
  LuPenTool,
  LuRocket,
  LuSearch,
  LuSmartphone,
  LuTruck,
  LuUsers,
} from "react-icons/lu";

export type NavItem = {
  label: string;
  href: string;
  /** Section id on the home page, used for the active state. */
  id: string;
  /** Opens a dropdown menu instead of linking directly. */
  menu?: MenuId;
};

export type MenuId = "services" | "products";

export type ProductItem = {
  name: string;
  description: string;
  /** Product website, or a page on this site. */
  href: string;
  icon: IconType;
};

export type ServiceItem = {
  title: string;
  description: string;
  href: string;
  icon: IconType;
  /** Listed in the footer. */
  featured?: boolean;
};

export type ServiceGroup = {
  id: string;
  label: string;
  tagline: string;
  items: ServiceItem[];
};

export const navigation: NavItem[] = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Services", href: "/#expertise", id: "expertise", menu: "services" },
  { label: "Products", href: "/#products", id: "products", menu: "products" },
  { label: "Insights", href: "/#insights", id: "insights" },
  { label: "Contact", href: "/contact", id: "contact" },
];

// Service links point at the services section until each service has its own page.
const servicesHref = "/#expertise";

export const serviceGroups: ServiceGroup[] = [
  {
    id: "build",
    label: "Build",
    tagline: "Web, mobile, AI & custom software",
    items: [
      {
        title: "Web Design & Development",
        description: "Fast, responsive websites and web apps.",
        href: servicesHref,
        featured: true,
        icon: LuGlobe,
      },
      {
        title: "Mobile App Development",
        description: "iOS, Android, Flutter and React Native apps.",
        href: servicesHref,
        featured: true,
        icon: LuSmartphone,
      },
      {
        title: "AI Development",
        description: "LLM apps, RAG chatbots, agents and ML.",
        href: servicesHref,
        featured: true,
        icon: LuBrainCircuit,
      },
      {
        title: "Software Development",
        description: "Custom software built around your business.",
        href: servicesHref,
        icon: LuCodeXml,
      },
      {
        title: "MVP & SaaS Development",
        description: "Launch an MVP fast, then scale it as SaaS.",
        href: servicesHref,
        icon: LuLayers,
      },
    ],
  },
  {
    id: "design",
    label: "Design",
    tagline: "Products people enjoy using",
    items: [
      {
        title: "Product Design & Development",
        description: "From idea and strategy to a shipped product.",
        href: servicesHref,
        icon: LuPenTool,
      },
      {
        title: "UI/UX Design",
        description: "Research, wireframes, prototypes and UI.",
        href: servicesHref,
        icon: LuPalette,
      },
    ],
  },
  {
    id: "teams",
    label: "Teams",
    tagline: "Senior people, when you need them",
    items: [
      {
        title: "Dedicated Teams",
        description: "Outsourced developers and staff augmentation.",
        href: servicesHref,
        icon: LuUsers,
      },
    ],
  },
  {
    id: "grow",
    label: "Grow",
    tagline: "Marketing that compounds",
    items: [
      {
        title: "SaaS Marketing",
        description: "Launch, acquisition and retention for SaaS.",
        href: servicesHref,
        icon: LuRocket,
      },
      {
        title: "SEO",
        description: "Technical SEO, content and ranking growth.",
        href: servicesHref,
        icon: LuSearch,
      },
      {
        title: "Digital Marketing",
        description: "Paid ads, social and performance campaigns.",
        href: servicesHref,
        featured: true,
        icon: LuMegaphone,
      },
    ],
  },
  {
    id: "source",
    label: "Source",
    tagline: "Products from trusted suppliers",
    items: [
      {
        title: "Product Sourcing",
        description: "Find, vet and negotiate with manufacturers.",
        href: servicesHref,
        featured: true,
        icon: LuPackageSearch,
      },
      {
        title: "Supplier Management",
        description: "Quality checks, logistics and fulfilment.",
        href: servicesHref,
        icon: LuTruck,
      },
    ],
  },
];

/** How the groups stack in the desktop mega menu: one array per column. */
export const megaMenuColumns: string[][] = [["build"], ["design", "teams"], ["grow", "source"]];

/**
 * QuiteSolution's own products, shown in the Products menu. While this is
 * empty the menu shows a "coming soon" note. Example entry:
 *   { name: "Product", description: "What it does.", href: "https://…", icon: LuSparkles }
 */
export const products: ProductItem[] = [];
