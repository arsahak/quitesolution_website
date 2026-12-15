import type { IconType } from "react-icons";
import {
  LuBrainCircuit,
  LuBuilding2,
  LuCodeXml,
  LuGlobe,
  LuHandshake,
  LuHeadphones,
  LuLayers,
  LuLifeBuoy,
  LuMegaphone,
  LuMonitor,
  LuPackageSearch,
  LuPalette,
  LuPenTool,
  LuRocket,
  LuScanBarcode,
  LuSearch,
  LuShapes,
  LuShoppingBag,
  LuSmartphone,
  LuSparkles,
  LuTruck,
  LuUserCog,
  LuUsers,
} from "react-icons/lu";
import { serviceUrl } from "@/lib/services";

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

/** Countries we source products from. */
export const sourcingCountries = ["China", "South Korea", "Bangladesh"];

export const navigation: NavItem[] = [
  { label: "About", href: "/about", id: "about" },
  { label: "Services", href: "/#expertise", id: "expertise", menu: "services" },
  { label: "Products", href: "/#products", id: "products", menu: "products" },
  { label: "Insights", href: "/insights", id: "insights" },
  { label: "Contact", href: "/contact", id: "contact" },
];

// Each service links to its own page at a top-level slug (see lib/services).

export const serviceGroups: ServiceGroup[] = [
  {
    id: "build",
    label: "Build",
    tagline: "Web, mobile, AI & custom software",
    items: [
      {
        title: "Web Design & Development",
        description: "Fast, responsive websites and web apps.",
        href: serviceUrl("web-design-development"),
        featured: true,
        icon: LuGlobe,
      },
      {
        title: "Mobile App Development",
        description: "iOS, Android, Flutter and React Native apps.",
        href: serviceUrl("mobile-app-development"),
        featured: true,
        icon: LuSmartphone,
      },
      {
        title: "Desktop App Development",
        description: "Windows, macOS and Linux apps for your business.",
        href: serviceUrl("desktop-app-development"),
        icon: LuMonitor,
      },
      {
        title: "AI Development",
        description: "LLM apps, RAG chatbots, agents and ML.",
        href: serviceUrl("ai-development"),
        featured: true,
        icon: LuBrainCircuit,
      },
      {
        title: "Software Development",
        description: "Custom software built around your business.",
        href: serviceUrl("software-development"),
        icon: LuCodeXml,
      },
      {
        title: "MVP & SaaS Development",
        description: "Launch an MVP fast, then scale it as SaaS.",
        href: serviceUrl("mvp-saas-development"),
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
        href: serviceUrl("product-design-development"),
        icon: LuPenTool,
      },
      {
        title: "UI/UX Design",
        description: "Research, wireframes, prototypes and UI.",
        href: serviceUrl("ui-ux-design"),
        icon: LuPalette,
      },
      {
        title: "Graphic Design",
        description: "Logos, brand identity, social and print design.",
        href: serviceUrl("graphic-design"),
        icon: LuShapes,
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
        href: serviceUrl("dedicated-teams"),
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
        href: serviceUrl("saas-marketing"),
        icon: LuRocket,
      },
      {
        title: "SEO",
        description: "Technical SEO, content and ranking growth.",
        href: serviceUrl("seo"),
        icon: LuSearch,
      },
      {
        title: "Digital Marketing",
        description: "Paid ads, social and performance campaigns.",
        href: serviceUrl("digital-marketing"),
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
        description: "Find, vet and negotiate with manufacturers across Asia.",
        href: serviceUrl("product-sourcing"),
        featured: true,
        icon: LuPackageSearch,
      },
      {
        title: "Supplier Management",
        description: "Quality checks, logistics and fulfilment.",
        href: serviceUrl("supplier-management"),
        icon: LuTruck,
      },
    ],
  },
];

/** How the groups stack in the desktop mega menu: one array per column. */
export const megaMenuColumns: string[][] = [["build"], ["design", "teams"], ["grow", "source"]];

// Product links point at the contact page until each product has its own site.
const productsHref = "/contact";

/**
 * QuiteSolution's own products, shown in the Products menu. While this is
 * empty the menu shows a "coming soon" note.
 */
export const products: ProductItem[] = [
  {
    name: "QuiteAI",
    description: "AI assistants and automation for your business.",
    href: productsHref,
    icon: LuSparkles,
  },
  {
    name: "Quiteup",
    description: "E-commerce platform to launch and run your store.",
    href: productsHref,
    icon: LuShoppingBag,
  },
  {
    name: "QuiteTech",
    description: "Online store for the latest gadgets and tech.",
    href: productsHref,
    icon: LuHeadphones,
  },
  {
    name: "QuiteRecovery",
    description: "Track and manage recoveries in one place.",
    href: productsHref,
    icon: LuLifeBuoy,
  },
  {
    name: "QuiteHR",
    description: "HR, attendance and payroll, all in one system.",
    href: productsHref,
    icon: LuUserCog,
  },
  {
    name: "QuitePOS",
    description: "Point of sale for shops, outlets and restaurants.",
    href: productsHref,
    icon: LuScanBarcode,
  },
  {
    name: "QuiteCRM",
    description: "Manage leads, customers and deals in one place.",
    href: productsHref,
    icon: LuHandshake,
  },
  {
    name: "QuiteERP",
    description: "Run inventory, sales, accounts and operations together.",
    href: productsHref,
    icon: LuBuilding2,
  },
];
