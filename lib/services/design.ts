import {
  LuAccessibility,
  LuBadgeCheck,
  LuBookOpen,
  LuChartLine,
  LuCodeXml,
  LuCompass,
  LuEye,
  LuFolderOpen,
  LuImage,
  LuLayoutTemplate,
  LuLightbulb,
  LuMap,
  LuMegaphone,
  LuMousePointerClick,
  LuPackage,
  LuPalette,
  LuPenTool,
  LuPrinter,
  LuRefreshCw,
  LuRocket,
  LuRoute,
  LuSearchCheck,
  LuShapes,
  LuSmartphone,
  LuUsers,
} from "react-icons/lu";
import {
  SiFigma,
  SiFlutter,
  SiFramer,
  SiMiro,
  SiNextdotjs,
  SiNotion,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import type { ServicePage } from ".";

export const designServices: ServicePage[] = [
  {
    slug: "product-design-development",
    title: "Product Design & Development",
    group: "Design",
    meta: {
      title: "Product Design & Development",
      description:
        "Product design and development by QuiteSolution — strategy, user research, UX/UI design and engineering in one team, from idea to launch.",
    },
    hero: {
      title: "From idea to a product",
      highlight: "people actually use.",
      description:
        "Strategy, design and engineering in one team — we shape your idea, design it around users and build it end to end.",
      highlights: ["Strategy to launch", "User-tested", "Design + code", "One team"],
    },
    offerings: {
      heading: { main: "Everything a product needs,", muted: "under one roof." },
      description:
        "We cover the full journey, so nothing gets lost between strategy, design and development.",
      items: [
        { title: "Product strategy", description: "Clarify the problem, the users and what success looks like.", icon: LuCompass },
        { title: "User research", description: "Interviews and testing to learn what users really need.", icon: LuUsers },
        { title: "UX & UI design", description: "Flows and interfaces that are simple and clear.", icon: LuPalette },
        { title: "Prototyping & validation", description: "Clickable prototypes tested before development.", icon: LuMousePointerClick },
        { title: "Full-stack development", description: "We build the product for web, mobile or both.", icon: LuCodeXml },
        { title: "Launch & iteration", description: "Release, measure and improve with real feedback.", icon: LuRocket },
      ],
    },
    included: {
      heading: { main: "Every product project includes", muted: "the full picture." },
      items: [
        { title: "Discovery workshop", description: "Align goals, users and scope from day one.", icon: LuLightbulb },
        { title: "User journeys", description: "Map how people move through your product.", icon: LuRoute },
        { title: "Design system", description: "Reusable components for a consistent product.", icon: LuShapes },
        { title: "Clickable prototype", description: "Try the product before it's built.", icon: LuMousePointerClick },
        { title: "Usability testing", description: "Real users find the problems early.", icon: LuEye },
        { title: "Development", description: "Production-ready code from the same team.", icon: LuCodeXml },
        { title: "Analytics", description: "Measure what users do after launch.", icon: LuChartLine },
        { title: "Product roadmap", description: "A clear plan for what comes next.", icon: LuMap },
      ],
    },
    process: [
      {
        title: "Discover",
        description: "We learn your business and users, then define the problem and goals together.",
        deliverables: ["Workshop", "Research", "Product brief"],
      },
      {
        title: "Design & validate",
        description: "We design the experience and test it with users before writing code.",
        deliverables: ["User flows", "UI design", "Prototype tests"],
      },
      {
        title: "Build",
        description: "The same team builds what was designed, with regular demos.",
        deliverables: ["Sprint demos", "Full-stack build", "QA"],
      },
      {
        title: "Launch & improve",
        description: "We launch, learn from real usage and plan the next steps.",
        deliverables: ["Launch", "Analytics", "Roadmap"],
      },
    ],
    stack: {
      title: "Tools for design and development.",
      items: [
        { name: "Figma", icon: SiFigma },
        { name: "Framer", icon: SiFramer },
        { name: "Miro", icon: SiMiro },
        { name: "Notion", icon: SiNotion },
        { name: "React", icon: SiReact },
        { name: "Next.js", icon: SiNextdotjs },
        { name: "Flutter", icon: SiFlutter },
        { name: "TypeScript", icon: SiTypescript },
      ],
    },
    faqs: [
      {
        question: "What is product design?",
        answer:
          "Product design covers everything about how a product works and feels: the problem it solves, the user journey, the interface and how it's built. It's much more than visuals.",
      },
      {
        question: "I only have an idea. Can you help?",
        answer:
          "Yes. Many of our projects start with just an idea. We help shape it into a clear product, test it with users and then build it.",
      },
      {
        question: "Why use one team for design and development?",
        answer:
          "It keeps decisions consistent, avoids hand-off problems and gets your product to market faster.",
      },
      {
        question: "Do you test designs with real users?",
        answer:
          "Yes. We test prototypes with people from your target audience and improve the design before development.",
      },
      {
        question: "How long does it take?",
        answer:
          "It depends on the product. We often deliver in phases — discovery and design first, then development — with a clear timeline for each.",
      },
      {
        question: "Can you improve an existing product?",
        answer:
          "Yes. We audit your current product, find the biggest problems and redesign or rebuild the parts that matter most.",
      },
    ],
    related: ["UI/UX Design", "MVP & SaaS Development", "Mobile App Development", "Web Design & Development"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    group: "Design",
    meta: {
      title: "UI/UX Design",
      description:
        "UI/UX design by QuiteSolution — user research, wireframes, interactive prototypes, design systems and modern interfaces for web and mobile.",
    },
    hero: {
      title: "Interfaces that are",
      highlight: "simple, clear and loved.",
      description:
        "We research your users, map their journeys and design apps and websites that are easy to use and look great.",
      highlights: ["User research", "Wireframes", "Prototypes", "Design systems"],
    },
    offerings: {
      heading: { main: "Design that makes products", muted: "easier to use." },
      description:
        "Good design reduces support requests, increases sign-ups and makes people want to come back.",
      items: [
        { title: "UX research", description: "Interviews, surveys and analytics to understand users.", icon: LuUsers },
        { title: "Wireframes & user flows", description: "The structure and steps of every key task.", icon: LuRoute },
        { title: "UI design", description: "Modern, on-brand screens for web and mobile.", icon: LuPalette },
        { title: "Interactive prototypes", description: "Clickable designs to test and present.", icon: LuMousePointerClick },
        { title: "Design systems", description: "Reusable components and guidelines for your team.", icon: LuShapes },
        { title: "UX audits & redesign", description: "Find what's hurting your product and fix it.", icon: LuSearchCheck },
      ],
    },
    included: {
      heading: { main: "Every design project comes with", muted: "everything developers need." },
      items: [
        { title: "Responsive layouts", description: "Designs for mobile, tablet and desktop.", icon: LuSmartphone },
        { title: "Accessibility", description: "Contrast, sizing and patterns that work for everyone.", icon: LuAccessibility },
        { title: "Usability testing", description: "Real feedback before development.", icon: LuEye },
        { title: "Clickable prototype", description: "Try the experience end to end.", icon: LuMousePointerClick },
        { title: "Component library", description: "Consistent, reusable UI parts.", icon: LuShapes },
        { title: "Style guide", description: "Colours, type and spacing defined once.", icon: LuPalette },
        { title: "Developer hand-off", description: "Specs and assets ready for building.", icon: LuCodeXml },
        { title: "Revisions", description: "Feedback rounds until it's right.", icon: LuRefreshCw },
      ],
    },
    process: [
      {
        title: "Research",
        description: "We learn about your users, goals and the problems with the current experience.",
        deliverables: ["User interviews", "UX audit", "Personas"],
      },
      {
        title: "Structure",
        description: "We map user journeys and wireframe the key screens.",
        deliverables: ["User flows", "Site map", "Wireframes"],
      },
      {
        title: "Design",
        description: "We design polished screens and build a clickable prototype.",
        deliverables: ["UI design", "Design system", "Prototype"],
      },
      {
        title: "Test & hand off",
        description: "We test with users, refine the design and prepare it for developers.",
        deliverables: ["Usability tests", "Revisions", "Dev hand-off"],
      },
    ],
    stack: {
      title: "Industry-standard design tools.",
      items: [
        { name: "Figma", icon: SiFigma },
        { name: "Framer", icon: SiFramer },
        { name: "Miro", icon: SiMiro },
        { name: "Notion", icon: SiNotion },
        { name: "Adobe Illustrator" },
        { name: "Adobe Photoshop" },
      ],
    },
    faqs: [
      {
        question: "What's the difference between UI and UX?",
        answer:
          "UX (user experience) is how a product works — the flows, structure and ease of use. UI (user interface) is how it looks — layout, colour, type and components. We do both.",
      },
      {
        question: "Do you design for mobile and web?",
        answer: "Yes. We design responsive websites, web apps and native-feeling mobile apps.",
      },
      {
        question: "Will I get the design files?",
        answer: "Yes. You get the full Figma files, components and assets.",
      },
      {
        question: "Can our own developers build your designs?",
        answer:
          "Yes. We prepare developer-ready specs and assets and can stay on hand during development. Or our team can build it for you.",
      },
      {
        question: "How many revisions are included?",
        answer:
          "We agree the feedback rounds at the start and keep refining until the design works for you and your users.",
      },
      {
        question: "Can you redesign our existing product?",
        answer:
          "Yes. We start with a UX audit to find the biggest issues, then redesign the parts that matter most.",
      },
    ],
    related: ["Product Design & Development", "Web Design & Development", "Mobile App Development", "Graphic Design"],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    group: "Design",
    meta: {
      title: "Graphic Design",
      description:
        "Graphic design by QuiteSolution — logo design, brand identity, social media creatives, print and packaging design.",
    },
    hero: {
      title: "Design that makes your brand",
      highlight: "impossible to miss.",
      description:
        "Logos, brand identity, social media and print design that look professional and stay consistent everywhere.",
      highlights: ["Logo & identity", "Social media", "Print-ready", "Brand guidelines"],
    },
    offerings: {
      heading: { main: "Visuals for every place", muted: "your brand shows up." },
      description:
        "From your first logo to everyday social posts, we keep your brand sharp and consistent.",
      items: [
        { title: "Logo design", description: "A memorable mark that fits your business.", icon: LuPenTool },
        { title: "Brand identity", description: "Colours, fonts and style that define your brand.", icon: LuPalette },
        { title: "Social media design", description: "Posts, stories and ad creatives that stop the scroll.", icon: LuImage },
        { title: "Print & packaging", description: "Business cards, brochures, labels and packaging.", icon: LuPackage },
        { title: "Marketing materials", description: "Flyers, banners, presentations and pitch decks.", icon: LuMegaphone },
        { title: "Illustrations & icons", description: "Custom illustrations and icon sets.", icon: LuShapes },
      ],
    },
    included: {
      heading: { main: "Every design project includes", muted: "files you can use right away." },
      items: [
        { title: "Design concepts", description: "Several directions to choose from.", icon: LuLightbulb },
        { title: "Revisions", description: "Feedback rounds until it's right.", icon: LuRefreshCw },
        { title: "Source files", description: "Editable AI, PSD and Figma files.", icon: LuFolderOpen },
        { title: "Every format", description: "PNG, SVG, PDF and more, for web and print.", icon: LuImage },
        { title: "Print-ready files", description: "Correct size, bleed and colour for printing.", icon: LuPrinter },
        { title: "Brand guidelines", description: "Simple rules to keep your brand consistent.", icon: LuBookOpen },
        { title: "Reusable templates", description: "Social and document templates for your team.", icon: LuLayoutTemplate },
        { title: "Full ownership", description: "You own the final designs.", icon: LuBadgeCheck },
      ],
    },
    process: [
      {
        title: "Brief",
        description: "We learn about your business, audience and the style you like.",
        deliverables: ["Design brief", "Moodboard", "References"],
      },
      {
        title: "Concepts",
        description: "We present design directions and you choose the one to develop.",
        deliverables: ["Initial concepts", "Chosen direction"],
      },
      {
        title: "Refine",
        description: "We refine the chosen design with your feedback until it's right.",
        deliverables: ["Revisions", "Final design"],
      },
      {
        title: "Deliver",
        description: "You get every file and format you need, ready to use.",
        deliverables: ["Source files", "Exports", "Guidelines"],
      },
    ],
    stack: {
      title: "Professional design tools.",
      items: [
        { name: "Adobe Illustrator" },
        { name: "Adobe Photoshop" },
        { name: "Adobe InDesign" },
        { name: "Figma", icon: SiFigma },
        { name: "Canva" },
      ],
    },
    faqs: [
      {
        question: "How long does a logo take?",
        answer:
          "It depends on the scope, but a logo usually goes from brief to final files in a few rounds of concepts and revisions. You get a clear timeline at the start.",
      },
      {
        question: "How many concepts will I see?",
        answer: "We agree the number of first concepts in the brief, then refine your favourite until it's right.",
      },
      {
        question: "Will I own the design?",
        answer: "Yes. Once the project is paid for, you own the final designs and get all the source files.",
      },
      {
        question: "Can you create a full brand identity?",
        answer: "Yes. Beyond the logo, we define your colours, typography, imagery style and brand guidelines.",
      },
      {
        question: "Do you design social media posts every month?",
        answer:
          "Yes. We can design monthly social content and ad creatives, or give you templates your team can reuse.",
      },
      {
        question: "Can you prepare files for printing?",
        answer:
          "Yes. We deliver print-ready files with the right size, bleed and colour settings, and can work with your printer.",
      },
    ],
    related: ["UI/UX Design", "Digital Marketing", "Web Design & Development", "Product Design & Development"],
  },
];
