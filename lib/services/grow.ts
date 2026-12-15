import {
  LuCalendar,
  LuChartLine,
  LuCodeXml,
  LuCompass,
  LuFileText,
  LuFilter,
  LuFlaskConical,
  LuGauge,
  LuImage,
  LuLink,
  LuMail,
  LuMap,
  LuMapPin,
  LuMegaphone,
  LuMessageCircle,
  LuMousePointerClick,
  LuNewspaper,
  LuRepeat,
  LuRocket,
  LuSearch,
  LuTarget,
  LuUsers,
  LuWrench,
} from "react-icons/lu";
import {
  SiGoogleads,
  SiGoogleanalytics,
  SiGooglesearchconsole,
  SiGoogletagmanager,
  SiHotjar,
  SiHubspot,
  SiInstagram,
  SiMailchimp,
  SiMeta,
  SiNextdotjs,
  SiSemrush,
  SiShopify,
  SiTiktok,
  SiWordpress,
} from "react-icons/si";
import type { ServicePage } from ".";

export const growServices: ServicePage[] = [
  {
    slug: "saas-marketing",
    title: "SaaS Marketing",
    group: "Grow",
    meta: {
      title: "SaaS Marketing",
      description:
        "SaaS marketing by QuiteSolution — go-to-market, content and SEO, paid acquisition, conversion optimisation and retention for software products.",
    },
    hero: {
      title: "Marketing that turns your SaaS into",
      highlight: "steady growth.",
      description:
        "Launch, acquisition and retention for software products — more sign-ups, more trials that convert and customers who stay.",
      highlights: ["Launch plans", "More sign-ups", "Trial to paid", "Lower churn"],
    },
    offerings: {
      heading: { main: "Growth for every stage", muted: "of your SaaS." },
      description:
        "Whether you're launching or scaling, we focus on the numbers that grow recurring revenue.",
      items: [
        { title: "Go-to-market & launch", description: "Positioning, a launch plan and your first customers.", icon: LuRocket },
        { title: "Content & SEO", description: "Content that ranks and attracts the right buyers.", icon: LuNewspaper },
        { title: "Paid acquisition", description: "Google, LinkedIn and Meta campaigns that bring trials.", icon: LuMousePointerClick },
        { title: "Conversion optimisation", description: "Better landing pages, pricing pages and sign-up flows.", icon: LuTarget },
        { title: "Email & lifecycle", description: "Onboarding and nurture emails that activate users.", icon: LuMail },
        { title: "Retention & churn", description: "Find out why customers leave and keep them longer.", icon: LuRepeat },
      ],
    },
    included: {
      heading: { main: "Every SaaS marketing plan includes", muted: "clear numbers." },
      items: [
        { title: "Growth audit", description: "Where you are now and the biggest opportunities.", icon: LuSearch },
        { title: "Positioning", description: "Clear messaging for the right customers.", icon: LuCompass },
        { title: "Funnel tracking", description: "Visitor to trial to paid, measured end to end.", icon: LuFilter },
        { title: "Campaign management", description: "Planning, launching and optimising campaigns.", icon: LuMegaphone },
        { title: "A/B testing", description: "Experiments that prove what works.", icon: LuFlaskConical },
        { title: "Content calendar", description: "A steady plan of useful content.", icon: LuCalendar },
        { title: "Monthly reports", description: "Clear results and next steps.", icon: LuChartLine },
        { title: "Strategy calls", description: "Regular calls to plan what's next.", icon: LuMessageCircle },
      ],
    },
    process: [
      {
        title: "Audit",
        description: "We review your product, funnel, data and competitors.",
        deliverables: ["Growth audit", "Funnel review", "Benchmarks"],
      },
      {
        title: "Strategy",
        description: "We agree the channels, messages and targets that matter most.",
        deliverables: ["Positioning", "Channel plan", "Targets"],
      },
      {
        title: "Execute",
        description: "We launch campaigns, publish content and run experiments.",
        deliverables: ["Campaigns", "Content", "Experiments"],
      },
      {
        title: "Measure & scale",
        description: "We report results, double down on what works and cut what doesn't.",
        deliverables: ["Reports", "Insights", "Scaling"],
      },
    ],
    stack: {
      title: "Tools for data-driven growth.",
      items: [
        { name: "Google Analytics", icon: SiGoogleanalytics },
        { name: "Google Ads", icon: SiGoogleads },
        { name: "Meta Ads", icon: SiMeta },
        { name: "HubSpot", icon: SiHubspot },
        { name: "Mailchimp", icon: SiMailchimp },
        { name: "Semrush", icon: SiSemrush },
        { name: "Hotjar", icon: SiHotjar },
      ],
    },
    faqs: [
      {
        question: "How is SaaS marketing different from regular marketing?",
        answer:
          "SaaS growth depends on recurring revenue, so we look beyond clicks to trials, activation, conversion to paid and churn. The whole funnel matters.",
      },
      {
        question: "Can you help us launch a new product?",
        answer:
          "Yes. We help with positioning, launch planning, landing pages and the first acquisition campaigns.",
      },
      {
        question: "Which channels do you use?",
        answer:
          "It depends on your buyers. Common channels are SEO and content, Google and LinkedIn ads, email and partnerships. We focus on the few that work best for you.",
      },
      {
        question: "How soon will we see results?",
        answer:
          "Paid campaigns can bring traffic quickly, while SEO and content build over months. We set realistic targets in the plan.",
      },
      {
        question: "Do you work with our product team?",
        answer:
          "Yes. Onboarding, pricing pages and in-app flows all affect growth, so we work closely with your product and design team.",
      },
      {
        question: "How do you report results?",
        answer:
          "You get regular reports with sign-ups, trials, conversions, costs and next steps — not vanity metrics.",
      },
    ],
    related: ["SEO", "Digital Marketing", "MVP & SaaS Development", "Web Design & Development"],
  },
  {
    slug: "seo",
    title: "SEO",
    group: "Grow",
    meta: {
      title: "SEO Services",
      description:
        "SEO services by QuiteSolution — technical SEO, keyword research, content, link building and local SEO that grow your Google rankings.",
    },
    hero: {
      title: "Get found on Google by",
      highlight: "customers ready to buy.",
      description:
        "Technical SEO, content and links that grow your rankings and bring steady, free traffic to your website.",
      highlights: ["Technical SEO", "Keyword research", "Content", "Local SEO"],
    },
    offerings: {
      heading: { main: "SEO that builds", muted: "lasting traffic." },
      description: "We fix what's holding your site back, then grow it with content and authority.",
      items: [
        { title: "Technical SEO", description: "Speed, crawlability, structure and Core Web Vitals.", icon: LuWrench },
        { title: "Keyword research", description: "Find the searches your customers actually make.", icon: LuSearch },
        { title: "On-page SEO", description: "Titles, content and structure that rank.", icon: LuFileText },
        { title: "Content strategy", description: "Articles and pages that answer real questions.", icon: LuNewspaper },
        { title: "Link building", description: "Quality backlinks that build authority.", icon: LuLink },
        { title: "Local SEO", description: "Show up in Google Maps and local results.", icon: LuMapPin },
      ],
    },
    included: {
      heading: { main: "Every SEO plan includes", muted: "clear, honest reporting." },
      items: [
        { title: "SEO audit", description: "A full health check of your website.", icon: LuSearch },
        { title: "Competitor analysis", description: "What competitors rank for and how to beat them.", icon: LuUsers },
        { title: "Keyword map", description: "The right keyword for every page.", icon: LuMap },
        { title: "Site fixes", description: "Technical issues fixed, not just reported.", icon: LuWrench },
        { title: "Content plan", description: "A clear plan of what to publish.", icon: LuCalendar },
        { title: "Schema markup", description: "Structured data for rich search results.", icon: LuCodeXml },
        { title: "Rank tracking", description: "Track positions for your key terms.", icon: LuChartLine },
        { title: "Monthly reports", description: "Traffic, rankings and leads, explained simply.", icon: LuFileText },
      ],
    },
    process: [
      {
        title: "Audit",
        description: "We check your site's health, your competitors and keyword opportunities.",
        deliverables: ["SEO audit", "Competitors", "Keywords"],
      },
      {
        title: "Fix",
        description: "We fix technical issues and optimise your most important pages.",
        deliverables: ["Technical fixes", "On-page SEO", "Schema"],
      },
      {
        title: "Grow",
        description: "We publish useful content and earn quality links.",
        deliverables: ["Content", "Links", "Local SEO"],
      },
      {
        title: "Measure",
        description: "We track rankings, traffic and leads, and keep improving.",
        deliverables: ["Rank tracking", "Reports", "Next steps"],
      },
    ],
    stack: {
      title: "Trusted SEO tools.",
      items: [
        { name: "Google Search Console", icon: SiGooglesearchconsole },
        { name: "Google Analytics", icon: SiGoogleanalytics },
        { name: "Google Tag Manager", icon: SiGoogletagmanager },
        { name: "Semrush", icon: SiSemrush },
        { name: "Ahrefs" },
        { name: "WordPress", icon: SiWordpress },
        { name: "Shopify", icon: SiShopify },
        { name: "Next.js", icon: SiNextdotjs },
      ],
    },
    faqs: [
      {
        question: "How long does SEO take to work?",
        answer:
          "SEO builds over time. Technical fixes can help within weeks, while content and links usually show stronger results over several months.",
      },
      {
        question: "Can you guarantee first place on Google?",
        answer:
          "No honest agency can guarantee rankings, because Google decides. We focus on proven work and report real progress in traffic, rankings and leads.",
      },
      {
        question: "Do you write the content?",
        answer: "Yes. We plan and write SEO content, or work with your team's writers and experts.",
      },
      {
        question: "What is local SEO?",
        answer:
          "Local SEO helps you appear when people nearby search for your services, including on Google Maps. It matters for any business with a location or service area.",
      },
      {
        question: "Do you work with any website platform?",
        answer: "Yes. We work with WordPress, Shopify, Next.js and most other platforms.",
      },
      {
        question: "How do you report progress?",
        answer: "Monthly reports show rankings, traffic, leads and the work done, with clear next steps.",
      },
    ],
    related: ["Digital Marketing", "SaaS Marketing", "Web Design & Development", "Graphic Design"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    group: "Grow",
    meta: {
      title: "Digital Marketing",
      description:
        "Digital marketing by QuiteSolution — Google Ads, Facebook and Instagram ads, social media management, creatives and performance campaigns.",
    },
    hero: {
      title: "Campaigns that bring",
      highlight: "real customers, not just clicks.",
      description:
        "Paid ads, social media and performance marketing that reach the right people and turn them into sales.",
      highlights: ["Google & Meta ads", "Social media", "Conversion tracking", "Clear reports"],
    },
    offerings: {
      heading: { main: "Every channel,", muted: "working together." },
      description: "We plan, run and optimise campaigns on the channels your customers use most.",
      items: [
        { title: "Google Ads", description: "Search, display and YouTube campaigns.", icon: LuMousePointerClick },
        { title: "Social media ads", description: "Facebook, Instagram, TikTok and LinkedIn ads.", icon: LuMegaphone },
        { title: "Social media management", description: "Content planning, posting and community management.", icon: LuCalendar },
        { title: "Content & creatives", description: "Ad creatives, videos and posts that stand out.", icon: LuImage },
        { title: "Email marketing", description: "Newsletters and automated campaigns that sell.", icon: LuMail },
        { title: "Analytics & tracking", description: "Pixels, conversions and dashboards set up right.", icon: LuChartLine },
      ],
    },
    included: {
      heading: { main: "Every campaign includes", muted: "full transparency." },
      items: [
        { title: "Marketing audit", description: "A clear view of what's working today.", icon: LuSearch },
        { title: "Audience research", description: "Who your customers are and where they spend time.", icon: LuUsers },
        { title: "Campaign strategy", description: "Channels, budget split and goals.", icon: LuCompass },
        { title: "Ad creatives", description: "Copy and visuals for every platform.", icon: LuImage },
        { title: "Conversion tracking", description: "Every lead and sale tracked.", icon: LuTarget },
        { title: "A/B testing", description: "Test ads and pages to improve results.", icon: LuFlaskConical },
        { title: "Budget optimisation", description: "Spend moves to what performs best.", icon: LuGauge },
        { title: "Monthly reports", description: "Results and next steps in plain language.", icon: LuFileText },
      ],
    },
    process: [
      {
        title: "Audit",
        description: "We review your current marketing, audience and goals.",
        deliverables: ["Marketing audit", "Audience", "Goals"],
      },
      {
        title: "Plan",
        description: "We choose the channels, messages and budget split.",
        deliverables: ["Strategy", "Channels", "Budget"],
      },
      {
        title: "Launch",
        description: "We create the ads, set up tracking and launch campaigns.",
        deliverables: ["Creatives", "Campaigns", "Tracking"],
      },
      {
        title: "Optimise",
        description: "We test, report and move budget to what works.",
        deliverables: ["Testing", "Reports", "Scaling"],
      },
    ],
    stack: {
      title: "Platforms we run campaigns on.",
      items: [
        { name: "Google Ads", icon: SiGoogleads },
        { name: "Meta", icon: SiMeta },
        { name: "Instagram", icon: SiInstagram },
        { name: "TikTok", icon: SiTiktok },
        { name: "LinkedIn" },
        { name: "Google Analytics", icon: SiGoogleanalytics },
        { name: "Mailchimp", icon: SiMailchimp },
        { name: "HubSpot", icon: SiHubspot },
      ],
    },
    faqs: [
      {
        question: "How much should I spend on ads?",
        answer:
          "It depends on your goals, market and margins. We recommend a starting budget in the plan and adjust it based on real results.",
      },
      {
        question: "Which platform is best for my business?",
        answer:
          "It depends on your customers. Consumer brands often do well on Facebook, Instagram and TikTok; B2B on Google and LinkedIn. We recommend the mix that fits you.",
      },
      {
        question: "Do you create the ad designs and videos?",
        answer: "Yes. Our team writes the copy and designs the creatives for every platform.",
      },
      {
        question: "How do you measure results?",
        answer:
          "We set up conversion tracking, so you see leads, sales and cost per result — not just clicks and likes.",
      },
      {
        question: "Is there a minimum contract?",
        answer:
          "We agree the scope and duration with you at the start and keep it flexible enough to grow with results.",
      },
      {
        question: "Do you manage our social media pages?",
        answer: "Yes. We can plan, design and publish content, and manage comments and messages.",
      },
    ],
    related: ["SEO", "SaaS Marketing", "Graphic Design", "Web Design & Development"],
  },
];
