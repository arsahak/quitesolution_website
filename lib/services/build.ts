import {
  LuAccessibility,
  LuAppWindow,
  LuBadgeCheck,
  LuBell,
  LuBookOpen,
  LuBot,
  LuBrainCircuit,
  LuBriefcase,
  LuBuilding2,
  LuChartColumn,
  LuChartLine,
  LuCloud,
  LuCode,
  LuCpu,
  LuCreditCard,
  LuDatabase,
  LuDownload,
  LuGauge,
  LuGitBranch,
  LuHandshake,
  LuLayers,
  LuLayoutDashboard,
  LuLayoutTemplate,
  LuLifeBuoy,
  LuLightbulb,
  LuMapPin,
  LuMessageSquare,
  LuMonitor,
  LuNewspaper,
  LuPalette,
  LuPencilLine,
  LuPlug,
  LuPrinter,
  LuRefreshCw,
  LuRocket,
  LuScanBarcode,
  LuScanEye,
  LuSearch,
  LuShieldCheck,
  LuShoppingBag,
  LuShoppingCart,
  LuSmartphone,
  LuTarget,
  LuUserCog,
  LuUsers,
  LuWifiOff,
  LuWorkflow,
} from "react-icons/lu";
import {
  SiAnthropic,
  SiDocker,
  SiDotnet,
  SiElectron,
  SiFastapi,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiHuggingface,
  SiKotlin,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiRust,
  SiSanity,
  SiShopify,
  SiSqlite,
  SiStripe,
  SiSwift,
  SiTailwindcss,
  SiTauri,
  SiTypescript,
  SiVercel,
  SiWordpress,
} from "react-icons/si";
import type { ServicePage } from ".";

export const buildServices: ServicePage[] = [
  {
    slug: "web-design-development",
    title: "Web Design & Development",
    group: "Build",
    meta: {
      title: "Web Design & Development",
      description:
        "Fast, responsive websites and web apps designed and built by QuiteSolution — business sites, online stores, landing pages and custom web applications.",
    },
    hero: {
      title: "Websites and web apps that",
      highlight: "grow your business.",
      description:
        "We design and build fast, good-looking sites that are easy to use, easy to find on Google and easy for your team to update.",
      highlights: ["Mobile-first", "SEO-ready", "Fast loading", "Easy to update"],
    },
    offerings: {
      heading: { main: "From a simple site to a full platform —", muted: "built for how you sell." },
      description:
        "Whatever you need on the web, we design it around your customers and build it to last.",
      items: [
        {
          title: "Business websites",
          description: "A clear, credible site that explains what you do and turns visitors into enquiries.",
          icon: LuLayoutTemplate,
        },
        {
          title: "E-commerce stores",
          description: "Online shops with secure checkout, product management and local payment options.",
          icon: LuShoppingCart,
        },
        {
          title: "Web applications",
          description: "Portals, booking systems and internal tools built around how your team works.",
          icon: LuCode,
        },
        {
          title: "Landing pages",
          description: "Focused pages for campaigns and launches, built to convert and easy to test.",
          icon: LuTarget,
        },
        {
          title: "SaaS dashboards",
          description: "Clean, data-heavy interfaces with accounts, roles and billing.",
          icon: LuLayoutDashboard,
        },
        {
          title: "Blogs & content sites",
          description: "Content-driven sites with a CMS, so publishing is quick and SEO comes built in.",
          icon: LuNewspaper,
        },
      ],
    },
    included: {
      heading: { main: "Every website we build comes with", muted: "the essentials, done right." },
      items: [
        { title: "Responsive design", description: "Looks and works great on phones, tablets and desktops.", icon: LuSmartphone },
        { title: "Speed & Core Web Vitals", description: "Optimised images, code and hosting for fast load times.", icon: LuGauge },
        { title: "Technical SEO", description: "Clean structure, metadata, sitemaps and schema from day one.", icon: LuSearch },
        { title: "Accessibility", description: "Readable, keyboard-friendly pages that work for everyone.", icon: LuAccessibility },
        { title: "Easy content editing", description: "A simple CMS so your team can update pages without code.", icon: LuPencilLine },
        { title: "Analytics & tracking", description: "Know where visitors come from and what they do.", icon: LuChartLine },
        { title: "Security & SSL", description: "HTTPS, secure forms and sensible protection by default.", icon: LuShieldCheck },
        { title: "Launch & support", description: "We handle the launch and stay on hand after it.", icon: LuLifeBuoy },
      ],
    },
    process: [
      {
        title: "Discover & plan",
        description: "We learn your business, audience and goals, then agree the pages, features and timeline.",
        deliverables: ["Project brief", "Sitemap", "Timeline"],
      },
      {
        title: "Design",
        description: "Wireframes first, then a polished UI in Figma that you review before any code is written.",
        deliverables: ["Wireframes", "UI design", "Prototype"],
      },
      {
        title: "Build & test",
        description: "We develop the site, connect your content and test it on every screen size and browser.",
        deliverables: ["Responsive build", "CMS setup", "QA testing"],
      },
      {
        title: "Launch & grow",
        description: "We launch, set up analytics and SEO, train your team and keep improving the site.",
        deliverables: ["Go-live", "Analytics", "Ongoing support"],
      },
    ],
    stack: {
      title: "Modern tools, picked for your project.",
      items: [
        { name: "Next.js", icon: SiNextdotjs },
        { name: "React", icon: SiReact },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Tailwind CSS", icon: SiTailwindcss },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "WordPress", icon: SiWordpress },
        { name: "Shopify", icon: SiShopify },
        { name: "Sanity", icon: SiSanity },
        { name: "Figma", icon: SiFigma },
        { name: "Vercel", icon: SiVercel },
      ],
    },
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer:
          "It depends on the size of the project. A landing page or small business site is usually much quicker than an online store or a custom web app. After our first call we give you a clear timeline with milestones.",
      },
      {
        question: "How much does a website cost?",
        answer:
          "The cost depends on the number of pages, features and integrations you need. We share a fixed quote with a clear scope after we understand your project, so there are no surprises.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Yes. We set up an easy content management system and show your team how to edit text, images, products and blog posts without touching code.",
      },
      {
        question: "Will my website be SEO-friendly?",
        answer:
          "Yes. Every site we build includes technical SEO: fast loading, clean structure, metadata, a sitemap and structured data. We can also help with content and ongoing SEO.",
      },
      {
        question: "Do you redesign existing websites?",
        answer:
          "Yes. We can refresh the design, rebuild it on a faster stack, or improve specific pages, while keeping your content and search rankings safe.",
      },
      {
        question: "Do you provide hosting and maintenance?",
        answer:
          "We can set up and manage hosting for you, and offer ongoing maintenance for updates, backups, security and improvements after launch.",
      },
    ],
    related: ["UI/UX Design", "SEO", "MVP & SaaS Development", "Mobile App Development"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    group: "Build",
    meta: {
      title: "Mobile App Development",
      description:
        "iOS and Android app development by QuiteSolution — cross-platform Flutter and React Native apps, native apps, and launch on the App Store and Google Play.",
    },
    hero: {
      title: "Mobile apps your customers",
      highlight: "love to open.",
      description:
        "We design and build fast, reliable iOS and Android apps — from the first prototype to the App Store and Google Play.",
      highlights: ["iOS & Android", "One codebase", "Offline-ready", "Store launch"],
    },
    offerings: {
      heading: { main: "Apps for every stage —", muted: "from first launch to scale." },
      description:
        "Native or cross-platform, we pick the approach that fits your product, budget and timeline.",
      items: [
        { title: "Cross-platform apps", description: "One Flutter or React Native codebase for both iOS and Android.", icon: LuLayers },
        { title: "Native iOS & Android", description: "Swift and Kotlin apps when you need full native performance.", icon: LuSmartphone },
        { title: "E-commerce & booking apps", description: "Shopping, ordering and booking flows with secure payments.", icon: LuShoppingBag },
        { title: "On-demand & delivery apps", description: "Live tracking, driver and customer apps, and admin panels.", icon: LuMapPin },
        { title: "Business & internal apps", description: "Field, inventory and team apps that replace paper and spreadsheets.", icon: LuBriefcase },
        { title: "App redesign & rescue", description: "Fix, modernise or take over an existing app.", icon: LuRefreshCw },
      ],
    },
    included: {
      heading: { main: "Every app we ship comes with", muted: "what it needs to succeed." },
      items: [
        { title: "UI/UX design", description: "Native-feeling screens designed for thumbs.", icon: LuPalette },
        { title: "Push notifications", description: "Bring users back at the right moment.", icon: LuBell },
        { title: "Secure login & payments", description: "Social login, OTP and trusted payment gateways.", icon: LuShieldCheck },
        { title: "Offline support", description: "Key features keep working on bad connections.", icon: LuWifiOff },
        { title: "Admin panel", description: "Manage users, content and orders from the web.", icon: LuLayoutDashboard },
        { title: "Analytics & crash reports", description: "See how the app is used and fix issues fast.", icon: LuChartLine },
        { title: "Store launch", description: "We handle App Store and Play Store listings and release.", icon: LuRocket },
        { title: "Updates & support", description: "OS updates, fixes and new features after launch.", icon: LuLifeBuoy },
      ],
    },
    process: [
      {
        title: "Discover & plan",
        description: "We map your users, core features and platforms, then plan the first release.",
        deliverables: ["Feature list", "User flows", "Timeline"],
      },
      {
        title: "Design",
        description: "Wireframes, then a clickable prototype you can try on your own phone.",
        deliverables: ["Wireframes", "UI design", "Prototype"],
      },
      {
        title: "Build & test",
        description: "We build in short sprints, share test builds and test on real devices.",
        deliverables: ["Sprint builds", "API & backend", "Device testing"],
      },
      {
        title: "Launch & grow",
        description: "We publish to the stores, track usage and keep improving the app.",
        deliverables: ["Store release", "Analytics", "Ongoing updates"],
      },
    ],
    stack: {
      title: "Proven tools for fast, stable apps.",
      items: [
        { name: "Flutter", icon: SiFlutter },
        { name: "React Native", icon: SiReact },
        { name: "Swift", icon: SiSwift },
        { name: "Kotlin", icon: SiKotlin },
        { name: "Firebase", icon: SiFirebase },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Figma", icon: SiFigma },
      ],
    },
    faqs: [
      {
        question: "Should I build for iOS, Android or both?",
        answer:
          "Most businesses need both. A cross-platform app built with Flutter or React Native launches on iOS and Android from one codebase, which saves time and cost. We recommend native only when your app really needs it.",
      },
      {
        question: "How long does it take to build an app?",
        answer:
          "It depends on the features and platforms. We usually start with a focused first version so you can launch sooner, then add features based on real feedback. You get a clear timeline after our first call.",
      },
      {
        question: "How much does an app cost?",
        answer:
          "Cost depends on the features, platforms and integrations. After we understand your idea, we share a fixed quote with a clear scope.",
      },
      {
        question: "Do you publish the app to the stores?",
        answer:
          "Yes. We prepare the store listings, handle the review process and publish the app to the Apple App Store and Google Play under your account.",
      },
      {
        question: "Do I own the source code?",
        answer: "Yes. Once the project is paid for, you own the code, the designs and the store accounts.",
      },
      {
        question: "Can you take over an existing app?",
        answer:
          "Yes. We review the code, fix urgent issues and plan improvements — or rebuild it if that's the better option.",
      },
    ],
    related: ["UI/UX Design", "MVP & SaaS Development", "Web Design & Development", "AI Development"],
  },
  {
    slug: "desktop-app-development",
    title: "Desktop App Development",
    group: "Build",
    meta: {
      title: "Desktop App Development",
      description:
        "Windows, macOS and Linux desktop apps by QuiteSolution — business tools, POS software, offline apps and hardware integrations.",
    },
    hero: {
      title: "Desktop software that",
      highlight: "works the way you do.",
      description:
        "Fast, reliable apps for Windows, macOS and Linux — for your team, your customers or your hardware.",
      highlights: ["Windows, macOS & Linux", "Works offline", "Auto-updates", "Secure"],
    },
    offerings: {
      heading: { main: "Desktop apps for", muted: "real, everyday work." },
      description:
        "We build desktop software when the browser isn't enough: offline work, local files, hardware or heavy processing.",
      items: [
        { title: "Business & productivity apps", description: "Tools your team uses all day, designed to save time.", icon: LuBriefcase },
        { title: "POS & retail software", description: "Point-of-sale, billing and inventory that work even offline.", icon: LuScanBarcode },
        { title: "Cross-platform apps", description: "One app for Windows, macOS and Linux with Electron or Tauri.", icon: LuMonitor },
        { title: "Hardware & device apps", description: "Software that talks to printers, scanners and other devices.", icon: LuCpu },
        { title: "Data & reporting tools", description: "Import, process and report on data locally and quickly.", icon: LuChartColumn },
        { title: "Web-to-desktop apps", description: "Turn your web app into an installable desktop app.", icon: LuAppWindow },
      ],
    },
    included: {
      heading: { main: "Every desktop app comes with", muted: "the essentials built in." },
      items: [
        { title: "Native look & feel", description: "Follows each platform's design so it feels at home.", icon: LuPalette },
        { title: "Offline-first", description: "Keeps working without internet and syncs later.", icon: LuWifiOff },
        { title: "Auto-updates", description: "Ship fixes and features without reinstalling.", icon: LuRefreshCw },
        { title: "Installers", description: "Signed installers for Windows, macOS and Linux.", icon: LuDownload },
        { title: "Local data & sync", description: "Fast local storage with optional cloud sync.", icon: LuDatabase },
        { title: "Security", description: "Encrypted data, secure login and code signing.", icon: LuShieldCheck },
        { title: "Hardware integration", description: "Printers, scanners, cash drawers and more.", icon: LuPrinter },
        { title: "Support", description: "Updates and help for your users after launch.", icon: LuLifeBuoy },
      ],
    },
    process: [
      {
        title: "Discover & plan",
        description: "We learn how your team works, which platforms you need and what the app must connect to.",
        deliverables: ["Requirements", "Platform plan", "Timeline"],
      },
      {
        title: "Design",
        description: "We design clear screens for the tasks people do most, and you review a prototype.",
        deliverables: ["Wireframes", "UI design", "Prototype"],
      },
      {
        title: "Build & test",
        description: "We build, connect hardware and data, and test on each operating system.",
        deliverables: ["Sprint builds", "OS testing", "Installers"],
      },
      {
        title: "Launch & support",
        description: "We package and release the app, set up updates and support your users.",
        deliverables: ["Release", "Auto-updates", "Ongoing support"],
      },
    ],
    stack: {
      title: "Reliable tools for every platform.",
      items: [
        { name: "Electron", icon: SiElectron },
        { name: "Tauri", icon: SiTauri },
        { name: ".NET", icon: SiDotnet },
        { name: "Python", icon: SiPython },
        { name: "Rust", icon: SiRust },
        { name: "SQLite", icon: SiSqlite },
        { name: "React", icon: SiReact },
        { name: "TypeScript", icon: SiTypescript },
      ],
    },
    faqs: [
      {
        question: "Do I need a desktop app or a web app?",
        answer:
          "If you need offline work, access to local files or hardware, or heavy processing, a desktop app is usually better. Otherwise a web app may be simpler. We'll recommend the right option after hearing your needs.",
      },
      {
        question: "Can one app work on Windows, macOS and Linux?",
        answer:
          "Yes. With cross-platform tools like Electron or Tauri we build one app that runs on all three, with platform-specific touches where needed.",
      },
      {
        question: "Will the app work offline?",
        answer: "Yes, if you need it to. We store data locally and sync it when the connection is back.",
      },
      {
        question: "How are updates delivered?",
        answer: "We set up automatic updates, so users get fixes and new features without reinstalling.",
      },
      {
        question: "Can the app connect to our existing systems?",
        answer:
          "Yes. We can connect it to your database, APIs, ERP or other software, and to devices like printers and scanners.",
      },
      {
        question: "How much does a desktop app cost?",
        answer:
          "It depends on the features, platforms and integrations. We share a fixed quote with a clear scope after our first call.",
      },
    ],
    related: ["Software Development", "Web Design & Development", "UI/UX Design", "Mobile App Development"],
  },
  {
    slug: "ai-development",
    title: "AI Development",
    group: "Build",
    meta: {
      title: "AI Development",
      description:
        "AI development by QuiteSolution — LLM apps, RAG chatbots, AI agents, computer vision and machine learning built around your own data.",
    },
    hero: {
      title: "AI that does real work for",
      highlight: "your business.",
      description:
        "We build LLM apps, RAG chatbots, AI agents and machine learning models that save time, answer questions and automate tasks — safely.",
      highlights: ["LLM & RAG", "AI agents", "Your data stays safe", "Measured results"],
    },
    offerings: {
      heading: { main: "Practical AI,", muted: "built around your data." },
      description:
        "We start from a real business problem, then pick the simplest AI that solves it well.",
      items: [
        { title: "AI chatbots & assistants", description: "Assistants that answer from your own documents and hand over to people.", icon: LuMessageSquare },
        { title: "RAG knowledge search", description: "Search and Q&A over your files, policies and product data.", icon: LuSearch },
        { title: "AI agents & automation", description: "Agents that use your tools to complete multi-step tasks.", icon: LuBot },
        { title: "Computer vision", description: "Detect, count and inspect objects in images and video.", icon: LuScanEye },
        { title: "Machine learning models", description: "Forecasting, classification and recommendations from your data.", icon: LuBrainCircuit },
        { title: "AI integration", description: "Add AI features to your existing app, CRM or website.", icon: LuPlug },
      ],
    },
    included: {
      heading: { main: "Every AI project includes", muted: "what makes it trustworthy." },
      items: [
        { title: "Use-case discovery", description: "We find where AI adds value before writing code.", icon: LuLightbulb },
        { title: "Data preparation", description: "Cleaning, structuring and indexing your content.", icon: LuDatabase },
        { title: "Model selection", description: "The right model for quality, speed and cost.", icon: LuCpu },
        { title: "Grounded answers", description: "Responses based on your content, with sources.", icon: LuBadgeCheck },
        { title: "Privacy & security", description: "Your data stays protected and under your control.", icon: LuShieldCheck },
        { title: "Human handover", description: "A clear path to a person when the AI is unsure.", icon: LuUsers },
        { title: "Evaluation & monitoring", description: "We test answer quality and track it after launch.", icon: LuChartLine },
        { title: "Cost control", description: "Caching and limits that keep running costs predictable.", icon: LuGauge },
      ],
    },
    process: [
      {
        title: "Discover",
        description: "We pick the right problem, check your data and agree how we'll measure success.",
        deliverables: ["Use cases", "Data review", "Success metrics"],
      },
      {
        title: "Prototype",
        description: "A quick proof of concept on your real data shows what's possible.",
        deliverables: ["Proof of concept", "Model choice", "Early results"],
      },
      {
        title: "Build & evaluate",
        description: "We build the full solution, connect your systems and test answer quality.",
        deliverables: ["Production app", "Integrations", "Quality tests"],
      },
      {
        title: "Launch & improve",
        description: "We launch, watch quality and costs, and keep improving with real usage.",
        deliverables: ["Go-live", "Monitoring", "Improvements"],
      },
    ],
    stack: {
      title: "Leading models and frameworks.",
      items: [
        { name: "OpenAI" },
        { name: "Anthropic", icon: SiAnthropic },
        { name: "LangChain", icon: SiLangchain },
        { name: "Python", icon: SiPython },
        { name: "PyTorch", icon: SiPytorch },
        { name: "Hugging Face", icon: SiHuggingface },
        { name: "FastAPI", icon: SiFastapi },
        { name: "PostgreSQL", icon: SiPostgresql },
      ],
    },
    faqs: [
      {
        question: "What can AI actually do for my business?",
        answer:
          "Common wins are answering customer questions, searching internal knowledge, drafting documents, sorting emails and tickets, and automating repetitive tasks. We help you pick the ones worth doing first.",
      },
      {
        question: "What is a RAG chatbot?",
        answer:
          "RAG (retrieval-augmented generation) lets an AI answer from your own documents. It finds the right passages first, then writes an answer with sources, so it stays accurate and up to date.",
      },
      {
        question: "Is my data safe?",
        answer:
          "Yes. We use providers and settings that don't train on your data, keep access controlled, and can host parts of the system on your own infrastructure when needed.",
      },
      {
        question: "How do you stop the AI from making things up?",
        answer:
          "We ground answers in your content, show sources, test with real questions and make the assistant hand over to a person when it isn't sure.",
      },
      {
        question: "How much does AI cost to run?",
        answer:
          "Running costs depend on usage and the model. We design for efficiency and give you an estimate before launch, so there are no surprises.",
      },
      {
        question: "Can you add AI to our existing software?",
        answer: "Yes. We can add AI features to your website, app, CRM or internal tools through APIs.",
      },
    ],
    related: ["Software Development", "MVP & SaaS Development", "Web Design & Development", "Product Design & Development"],
  },
  {
    slug: "software-development",
    title: "Software Development",
    group: "Build",
    meta: {
      title: "Custom Software Development",
      description:
        "Custom software development by QuiteSolution — ERP, CRM, portals, APIs, integrations and workflow automation built around your business.",
    },
    hero: {
      title: "Custom software built around",
      highlight: "how you work.",
      description:
        "We build reliable systems — ERPs, CRMs, portals, APIs and integrations — that fit your processes instead of forcing new ones.",
      highlights: ["Built to fit", "Scalable", "Secure", "Long-term support"],
    },
    offerings: {
      heading: { main: "Software that fits your business,", muted: "not the other way round." },
      description:
        "When off-the-shelf tools don't fit, we design and build software around your exact workflow.",
      items: [
        { title: "ERP & operations systems", description: "Inventory, purchasing, finance and HR in one place.", icon: LuBuilding2 },
        { title: "CRM & sales tools", description: "Track leads, deals and customers the way your team sells.", icon: LuHandshake },
        { title: "Customer & partner portals", description: "Secure portals for orders, documents and support.", icon: LuLayoutDashboard },
        { title: "APIs & integrations", description: "Connect your apps, payment gateways and third-party services.", icon: LuPlug },
        { title: "Workflow automation", description: "Replace manual steps and spreadsheets with automated flows.", icon: LuWorkflow },
        { title: "Legacy modernisation", description: "Move old systems to modern, maintainable technology.", icon: LuRefreshCw },
      ],
    },
    included: {
      heading: { main: "Every system we build is made", muted: "to last for years." },
      items: [
        { title: "Clean architecture", description: "Code that's easy to change and extend.", icon: LuLayers },
        { title: "Roles & permissions", description: "The right access for every person.", icon: LuUserCog },
        { title: "Security", description: "Secure login, encryption and audit trails.", icon: LuShieldCheck },
        { title: "Automated testing", description: "Tests that catch problems before your users do.", icon: LuBadgeCheck },
        { title: "Cloud deployment", description: "Reliable hosting that scales with you.", icon: LuCloud },
        { title: "Documentation", description: "Clear docs for your team and future developers.", icon: LuBookOpen },
        { title: "Data migration", description: "We move your existing data safely.", icon: LuDatabase },
        { title: "Maintenance", description: "Updates, monitoring and support after launch.", icon: LuLifeBuoy },
      ],
    },
    process: [
      {
        title: "Discover & plan",
        description: "We map your workflow, users and systems, and plan the software in phases.",
        deliverables: ["Requirements", "System design", "Roadmap"],
      },
      {
        title: "Design",
        description: "We design the screens and flows, and you review them before development.",
        deliverables: ["User flows", "UI design", "Prototype"],
      },
      {
        title: "Build & test",
        description: "We build in sprints with regular demos, so you see progress as it happens.",
        deliverables: ["Sprint demos", "Integrations", "Automated tests"],
      },
      {
        title: "Launch & support",
        description: "We deploy, move your data, train your team and support the system.",
        deliverables: ["Deployment", "Training", "Ongoing support"],
      },
    ],
    stack: {
      title: "Proven, maintainable technology.",
      items: [
        { name: "Node.js", icon: SiNodedotjs },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Python", icon: SiPython },
        { name: ".NET", icon: SiDotnet },
        { name: "React", icon: SiReact },
        { name: "Next.js", icon: SiNextdotjs },
        { name: "PostgreSQL", icon: SiPostgresql },
        { name: "MongoDB", icon: SiMongodb },
        { name: "Docker", icon: SiDocker },
      ],
    },
    faqs: [
      {
        question: "Why custom software instead of an off-the-shelf tool?",
        answer:
          "Off-the-shelf tools are great when they fit. Custom software makes sense when your process is a real advantage, when you pay for many tools that don't connect, or when you've outgrown spreadsheets.",
      },
      {
        question: "How long does a custom software project take?",
        answer:
          "It depends on the scope. We usually deliver in phases, so the most valuable part goes live first and the rest follows.",
      },
      {
        question: "How much does custom software cost?",
        answer:
          "Cost depends on the features, users and integrations. We give you a fixed quote for each phase after we understand your needs.",
      },
      {
        question: "Can it connect to the tools we already use?",
        answer:
          "Yes. We integrate with accounting, payment, messaging, ERP and other systems through their APIs.",
      },
      {
        question: "Who owns the software?",
        answer: "You do. Once it's paid for, the code, data and documentation are yours.",
      },
      {
        question: "Do you maintain the software after launch?",
        answer: "Yes. We offer ongoing maintenance for updates, security, backups and new features.",
      },
    ],
    related: ["AI Development", "Web Design & Development", "Desktop App Development", "Dedicated Teams"],
  },
  {
    slug: "mvp-saas-development",
    title: "MVP & SaaS Development",
    group: "Build",
    meta: {
      title: "MVP & SaaS Development",
      description:
        "MVP and SaaS development by QuiteSolution — launch a focused first version fast, then scale it with subscriptions, teams and reliable infrastructure.",
    },
    hero: {
      title: "Launch your MVP fast,",
      highlight: "then scale it as SaaS.",
      description:
        "We turn your idea into a working product people can use, then build the subscriptions, accounts and infrastructure to grow it.",
      highlights: ["Focused first version", "Subscriptions & billing", "Multi-tenant", "Built to scale"],
    },
    offerings: {
      heading: { main: "From idea to product,", muted: "and from product to business." },
      description:
        "We help founders and teams ship the smallest product that proves the idea, then grow it.",
      items: [
        { title: "MVP development", description: "A focused first version to test with real users.", icon: LuRocket },
        { title: "SaaS platforms", description: "Multi-tenant products with accounts, teams and roles.", icon: LuLayers },
        { title: "Subscriptions & billing", description: "Plans, trials, invoices and payments built in.", icon: LuCreditCard },
        { title: "Admin & analytics dashboards", description: "See users, revenue and usage at a glance.", icon: LuLayoutDashboard },
        { title: "Prototype to production", description: "Turn a no-code tool or prototype into solid software.", icon: LuGitBranch },
        { title: "Scaling & performance", description: "Make an existing SaaS faster and ready for more users.", icon: LuGauge },
      ],
    },
    included: {
      heading: { main: "Every MVP is built", muted: "to grow, not to be thrown away." },
      items: [
        { title: "Product scoping", description: "We cut to the features that prove your idea.", icon: LuTarget },
        { title: "UX & UI design", description: "Simple onboarding and clean screens.", icon: LuPalette },
        { title: "Accounts & teams", description: "Sign-up, login, invites and roles.", icon: LuUsers },
        { title: "Payments", description: "Subscriptions with Stripe or local gateways.", icon: LuCreditCard },
        { title: "Product analytics", description: "Know how users find and use your product.", icon: LuChartLine },
        { title: "Scalable cloud setup", description: "Hosting that grows with your users.", icon: LuCloud },
        { title: "Security", description: "Secure data and best-practice defaults.", icon: LuShieldCheck },
        { title: "Iteration support", description: "We keep shipping improvements after launch.", icon: LuRefreshCw },
      ],
    },
    process: [
      {
        title: "Scope",
        description: "We define the problem, the users and the smallest feature set that proves the idea.",
        deliverables: ["Feature list", "User flows", "Roadmap"],
      },
      {
        title: "Design",
        description: "We design the key flows and test them before building.",
        deliverables: ["Wireframes", "UI design", "Prototype"],
      },
      {
        title: "Build",
        description: "We build in short sprints with demos, so you can show progress to users and investors.",
        deliverables: ["Sprint demos", "Core features", "Payments"],
      },
      {
        title: "Launch & scale",
        description: "We launch, measure what users do and plan the next features with you.",
        deliverables: ["Launch", "Analytics", "Next features"],
      },
    ],
    stack: {
      title: "A modern stack that scales.",
      items: [
        { name: "Next.js", icon: SiNextdotjs },
        { name: "React", icon: SiReact },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "PostgreSQL", icon: SiPostgresql },
        { name: "Stripe", icon: SiStripe },
        { name: "Docker", icon: SiDocker },
        { name: "Vercel", icon: SiVercel },
      ],
    },
    faqs: [
      {
        question: "What is an MVP?",
        answer:
          "A minimum viable product is the smallest version of your product that solves the core problem for real users. It helps you learn fast and avoid building features nobody needs.",
      },
      {
        question: "How quickly can you build an MVP?",
        answer:
          "It depends on the idea, but we keep the first version focused so you can launch as early as possible. You get a timeline after our first call.",
      },
      {
        question: "Will we need to rebuild it later?",
        answer:
          "No. We build MVPs on a solid, scalable foundation, so you keep adding features instead of starting over.",
      },
      {
        question: "Can you help us decide which features to build first?",
        answer:
          "Yes. Product scoping is part of every project — we help you prioritise based on your users and goals.",
      },
      {
        question: "Do you handle subscriptions and payments?",
        answer: "Yes. We set up plans, trials, invoices and payments with providers like Stripe or local gateways.",
      },
      {
        question: "Can you work with our existing team?",
        answer: "Yes. We can build the whole product, or join your team for specific parts.",
      },
    ],
    related: ["Product Design & Development", "SaaS Marketing", "Web Design & Development", "AI Development"],
  },
];
