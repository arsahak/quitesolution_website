import type { IconType } from "react-icons";
import { buildServices } from "./build";
import { designServices } from "./design";
import { growServices } from "./grow";
import { sourceServices } from "./source";
import { teamServices } from "./teams";

export type ServiceFeature = { title: string; description: string; icon: IconType };

export type ServiceStep = { title: string; description: string; deliverables: string[] };

/** A tool or place shown as a chip; without an icon the chip shows a dot. */
export type ServiceTool = { name: string; icon?: IconType };

/** A section heading in two tones: the main words, then a muted ending. */
export type TwoToneHeading = { main: string; muted: string };

export type ServicePage = {
  slug: string;
  /** Service name, exactly as in the navigation. */
  title: string;
  /** Service group label, e.g. "Build". */
  group: string;
  meta: { title: string; description: string };
  hero: {
    /** Heading before the highlighted words. */
    title: string;
    highlight: string;
    description: string;
    highlights: string[];
  };
  offerings: { heading: TwoToneHeading; description: string; items: ServiceFeature[] };
  included: { heading: TwoToneHeading; items: ServiceFeature[] };
  process: ServiceStep[];
  /** Chips near the end of the page; the eyebrow defaults to "Tools we use". */
  stack: { eyebrow?: string; title: string; items: ServiceTool[] };
  faqs: { question: string; answer: string }[];
  /** Titles of related services from the navigation. */
  related: string[];
};

export const servicePages: ServicePage[] = [
  ...buildServices,
  ...designServices,
  ...teamServices,
  ...growServices,
  ...sourceServices,
];

export const getServicePage = (slug: string) =>
  servicePages.find((service) => service.slug === slug);

/** Each service page lives at a top-level slug, e.g. /web-design-development. */
export const serviceUrl = (slug: string) => `/${slug}`;
