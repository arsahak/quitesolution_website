import aiAssistantCover from "@/public/assets/insights/ai-assistant.svg";
import mvpPlaybookCover from "@/public/assets/insights/mvp-playbook.svg";
import seoChecklistCover from "@/public/assets/insights/seo-checklist.svg";
import type { StaticImageData } from "next/image";

/**
 * Sample articles written in-house. They appear on the home page and have
 * their own pages at /insights/[slug], ahead of articles from the CMS.
 */

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "callout"; title: string; text: string }
  | { type: "quote"; text: string };

export type SampleInsight = {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** ISO date. */
  date: string;
  readTime: string;
  image: StaticImageData;
  body: ArticleBlock[];
  takeaways: string[];
};

export const sampleInsights: SampleInsight[] = [
  {
    slug: "add-ai-assistant-to-business-website",
    title: "How to add a useful AI assistant to your business website",
    description:
      "What a RAG chatbot can answer, what it costs to run, and how to launch one your customers will trust.",
    category: "AI Development",
    date: "2026-11-18",
    readTime: "6 min read",
    image: aiAssistantCover,
    body: [
      {
        type: "p",
        text: "Most website chatbots frustrate people. They answer a question nobody asked, loop back to the same three buttons, or confidently make things up. A useful AI assistant is different: it answers real questions from your own content, knows when to hand over to a person, and is measured like any other feature of your business.",
      },
      {
        type: "p",
        text: "Here is how we approach it with clients, from deciding what the assistant should do to keeping it accurate after launch.",
      },
      { type: "h2", text: "What a useful assistant actually does" },
      {
        type: "list",
        items: [
          "Answers questions from your own documents — pricing, policies, product details and FAQs.",
          "Qualifies new leads by asking a few simple questions, then books a call or sends the details to your team.",
          "Hands the conversation to a person, with the full context, the moment it is unsure.",
          "Works around the clock, and in your customers' language.",
        ],
      },
      { type: "h2", text: "How it works: RAG in plain English" },
      {
        type: "p",
        text: "Retrieval-augmented generation (RAG) is the pattern behind most reliable business assistants. Instead of relying on what a language model remembers, the assistant looks up the right information first and answers from that.",
      },
      {
        type: "steps",
        items: [
          {
            title: "Collect your content",
            text: "Help-centre articles, product pages, policies and answers from past support tickets.",
          },
          {
            title: "Index it",
            text: "The content is split into short passages and stored in a vector database so it can be searched by meaning, not just keywords.",
          },
          {
            title: "Retrieve the right passages",
            text: "For every question, the assistant finds the few passages most likely to contain the answer.",
          },
          {
            title: "Answer with sources",
            text: "The model writes a reply using only those passages, and links to where the information came from.",
          },
        ],
      },
      {
        type: "callout",
        title: "Rule of thumb",
        text: "If a new employee couldn't answer the question from your documents, the assistant can't either. Fixing the content usually improves answers more than changing the model.",
      },
      { type: "h2", text: "What it costs to run" },
      {
        type: "p",
        text: "The cost has three parts: building it once, paying for model usage on each conversation, and keeping the content and integrations up to date. For most small and mid-sized businesses the monthly usage cost is modest compared with the support time it saves — but it depends on traffic, so we estimate it from your real numbers before building anything.",
      },
      { type: "h2", text: "Launch it safely" },
      {
        type: "list",
        items: [
          "Start narrow: one job, such as answering pre-sales questions, done well.",
          "Show sources under each answer so people can check for themselves.",
          "Keep a clear 'Talk to a person' option on every screen.",
          "Never index anything customers shouldn't see — internal notes, personal data or private pricing.",
          "Review a sample of conversations every week and improve the content behind weak answers.",
        ],
      },
      { type: "h2", text: "Measure what matters" },
      {
        type: "p",
        text: "Track how many conversations end without a handover, how often people ask for a person, how satisfied they are, and how many qualified leads the assistant captures. Those four numbers tell you whether it is helping your business or just adding noise.",
      },
    ],
    takeaways: [
      "A good assistant answers from your own content, not from the model's memory.",
      "Clear, up-to-date documents matter more than the choice of model.",
      "Start with one narrow job and always offer a path to a person.",
      "Review real conversations weekly and measure resolution, handovers and leads.",
    ],
  },
  {
    slug: "idea-to-mvp-launch-playbook",
    title: "From idea to MVP: our product launch playbook",
    description:
      "How we scope, design and ship a first version fast — without building things nobody asked for.",
    category: "MVP & SaaS",
    date: "2026-11-04",
    readTime: "7 min read",
    image: mvpPlaybookCover,
    body: [
      {
        type: "p",
        text: "A minimum viable product is not a cheaper version of the full product. It is the smallest thing you can put in front of real users to learn whether the idea works. Treat it that way and you save months — and most of your budget — for the parts that actually matter.",
      },
      {
        type: "p",
        text: "This is the playbook we follow with founders and teams. The timeline flexes with the product, but the order of the steps does not.",
      },
      { type: "h2", text: "Step 1: Define the one job" },
      {
        type: "p",
        text: "Before any design or code, we agree on four things in writing. If they are fuzzy, everything after them will be too.",
      },
      {
        type: "list",
        items: [
          "Who the first user is — specific enough that you could name ten of them.",
          "The single problem the product solves for them.",
          "What success looks like in the first month after launch.",
          "What we will deliberately not build yet.",
        ],
      },
      { type: "h2", text: "Step 2: Design the core flow" },
      {
        type: "p",
        text: "We sketch the path a user takes from signing up to getting value, then turn it into a clickable prototype. Showing that prototype to five real users catches most usability problems before a single line of production code exists.",
      },
      { type: "h2", text: "Step 3: Build in small, shippable steps" },
      {
        type: "steps",
        items: [
          {
            title: "Foundations",
            text: "Sign-up, accounts, the data model and a deployment pipeline, so every later change ships safely.",
          },
          {
            title: "The core feature",
            text: "The one job from step 1, built end to end and usable on its own.",
          },
          {
            title: "Onboarding and payments",
            text: "Only what is needed for a first user to start, and for you to charge if that is part of the test.",
          },
          {
            title: "Analytics",
            text: "A few events that tell you whether people reach the moment of value — and where they drop off.",
          },
        ],
      },
      {
        type: "callout",
        title: "The scope test",
        text: "If a feature doesn't help a first user complete the core job, it waits for version two. Writing it on a 'later' list is the easiest way to say no without losing the idea.",
      },
      { type: "h2", text: "Step 4: Launch to real users" },
      {
        type: "list",
        items: [
          "Start with a small group you can talk to directly.",
          "Join their first sessions or onboarding calls and watch where they hesitate.",
          "Measure activation — the share of new users who reach the core value.",
          "Collect feedback in one place so patterns are easy to spot.",
        ],
      },
      { type: "quote", text: "Launch is the start of learning, not the finish line." },
      { type: "h2", text: "After launch: decide with data" },
      {
        type: "p",
        text: "With real usage in hand, the next decision is usually clear: double down on what people use, fix what confuses them, and drop what nobody touches. That is when it makes sense to invest in scale — not before.",
      },
    ],
    takeaways: [
      "An MVP exists to learn, so define the one job and the success measure first.",
      "Test a clickable prototype with five users before writing production code.",
      "Build foundations, the core feature, onboarding and analytics — in that order.",
      "Launch small, watch real users, and let the data decide version two.",
    ],
  },
  {
    slug: "technical-seo-checklist-new-websites",
    title: "A technical SEO checklist for new websites and web apps",
    description:
      "Twelve checks we run before every launch so search engines can find, read and rank your pages.",
    category: "SEO & Growth",
    date: "2026-10-21",
    readTime: "8 min read",
    image: seoChecklistCover,
    body: [
      {
        type: "p",
        text: "Great content can't rank if search engines can't reach it, understand it or load it quickly. Technical SEO is the groundwork that makes everything else count — and it is far easier to get right before launch than to fix afterwards.",
      },
      {
        type: "p",
        text: "These are the checks we run on every website and web app we ship, grouped by what they protect.",
      },
      { type: "h2", text: "Crawling and indexing" },
      {
        type: "list",
        items: [
          "A robots.txt file that allows the pages you want found — and blocks admin or staging areas.",
          "An XML sitemap that lists every public page, submitted in Google Search Console.",
          "No leftover 'noindex' tags from the staging site.",
          "A canonical URL on every page, so duplicates don't compete with each other.",
        ],
      },
      { type: "h2", text: "Speed and Core Web Vitals" },
      {
        type: "p",
        text: "Google measures real-world experience with three Core Web Vitals. Aim for these targets on mobile, not just on a fast office connection:",
      },
      {
        type: "steps",
        items: [
          {
            title: "Largest Contentful Paint under 2.5 s",
            text: "The main content appears quickly. Compress and correctly size images, and load the hero image first.",
          },
          {
            title: "Interaction to Next Paint under 200 ms",
            text: "The page responds quickly to taps and clicks. Keep JavaScript lean and defer what isn't needed yet.",
          },
          {
            title: "Cumulative Layout Shift under 0.1",
            text: "Nothing jumps around while loading. Reserve space for images, embeds and fonts.",
          },
        ],
      },
      { type: "h2", text: "Structure search engines understand" },
      {
        type: "list",
        items: [
          "One clear H1 per page, followed by headings in a logical order.",
          "Short, descriptive URLs that use words people search for.",
          "Internal links between related pages, with meaningful link text.",
          "Descriptive alt text on images that carry meaning.",
        ],
      },
      { type: "h2", text: "Titles, descriptions and sharing" },
      {
        type: "p",
        text: "Every page needs a unique title (around 60 characters) and meta description (around 155 characters) that match what the page is about. Add Open Graph tags and a share image so links look good on social media and messaging apps.",
      },
      {
        type: "callout",
        title: "Structured data",
        text: "Add schema markup for your organisation, articles, products or FAQs, then test it with Google's Rich Results Test. It helps search engines understand your pages and can earn richer search results.",
      },
      { type: "h2", text: "The 12-point launch checklist" },
      {
        type: "list",
        items: [
          "robots.txt allows public pages",
          "XML sitemap submitted",
          "No stray noindex tags",
          "Canonical URLs set",
          "HTTPS everywhere, with redirects from HTTP",
          "Core Web Vitals in the green on mobile",
          "Mobile-friendly layout and tap targets",
          "One H1 and logical headings per page",
          "Unique titles and meta descriptions",
          "Open Graph tags and share images",
          "Structured data validated",
          "Search Console and analytics connected",
        ],
      },
      { type: "h2", text: "Measure from day one" },
      {
        type: "p",
        text: "Connect Google Search Console and analytics before launch, not after. Watch indexing reports, fix crawl errors and broken links quickly, and you'll have clean data to grow from.",
      },
    ],
    takeaways: [
      "Make sure search engines can crawl and index the right pages before launch.",
      "Hit Core Web Vitals targets on mobile: LCP under 2.5 s, INP under 200 ms, CLS under 0.1.",
      "Give every page a clear structure, unique metadata and structured data.",
      "Connect Search Console and analytics on day one.",
    ],
  },
];

export const getSampleInsight = (slug: string) =>
  sampleInsights.find((insight) => insight.slug === slug);

export const formatArticleDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
