"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaAws } from "react-icons/fa";
import {
  LuArrowUpRight,
  LuBot,
  LuBoxes,
  LuBraces,
  LuBrainCircuit,
  LuBrainCog,
  LuCheck,
  LuCloud,
  LuCodeXml,
  LuDatabase,
  LuDatabaseZap,
  LuMail,
  LuMessageSquareText,
  LuNetwork,
  LuPanelsTopLeft,
  LuScanEye,
  LuServer,
  LuShieldCheck,
} from "react-icons/lu";
import {
  SiApachekafka,
  SiAuth0,
  SiCloudflare,
  SiDjango,
  SiDocker,
  SiElasticsearch,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiFramer,
  SiGithubactions,
  SiGrafana,
  SiGraphql,
  SiHuggingface,
  SiJsonwebtokens,
  SiJupyter,
  SiKeras,
  SiKubernetes,
  SiLangchain,
  SiLanggraph,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiNumpy,
  SiOllama,
  SiOnnx,
  SiOpencv,
  SiPostgresql,
  SiPrisma,
  SiPrometheus,
  SiPython,
  SiPytorch,
  SiQdrant,
  SiReact,
  SiRedis,
  SiRedux,
  SiScikitlearn,
  SiSocketdotio,
  SiSqlalchemy,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTerraform,
  SiTypescript,
  SiWebrtc,
  SiYolo,
} from "react-icons/si";

const specialties = [
  {
    title: "Frontend Development",
    tagline: "Interfaces people enjoy using",
    icon: LuPanelsTopLeft,
    accent: "from-[#fbb836] to-[#f7801f]",
    image: "/expertise/frontend-development.png",
    imageAlt:
      "Responsive frontend interfaces across desktop, tablet, and mobile screens",
    description:
      "Responsive interfaces for web and mobile, with thoughtful interactions and reliable state management.",
    capabilities: [
      "Product interfaces for SaaS and web platforms",
      "Responsive, mobile-first layouts for every screen",
      "Cross-platform applications with React Native",
      "Reusable components and scalable design systems",
      "Complex client state and server-data caching",
      "Accessible, animated and performance-focused UI",
    ],
    technologies: [
      { label: "React", icon: SiReact },
      { label: "Next.js", icon: SiNextdotjs },
      { label: "React Native", icon: SiReact },
      { label: "Expo", icon: SiExpo },
      { label: "TypeScript", icon: SiTypescript },
      { label: "Tailwind CSS", icon: SiTailwindcss },
      { label: "Redux Toolkit", icon: SiRedux },
      { label: "Framer Motion", icon: SiFramer },
      { label: "Auth.js", icon: SiAuth0 },
      // { label: "TanStack Query", icon: SiReactquery },
      // { label: "React Hook Form", icon: SiReacthookform },
    ],
  },
  {
    title: "Backend & APIs",
    tagline: "The logic behind the scenes",
    icon: LuServer,
    accent: "from-[#f7801f] to-[#e2520f]",
    image: "/expertise/backend-apis.png",
    imageAlt:
      "Backend servers and APIs connecting secure web and mobile applications",
    description:
      "Secure services, async APIs, and microservices that connect the interface to the business logic.",
    capabilities: [
      "REST API architecture, documentation and versioning",
      "GraphQL schemas, resolvers and data loading",
      "Role-based access, JWT and OAuth authentication",
      "Payments, webhooks and third-party integrations",
      "Background jobs, queues and scheduled workflows",
      "Testing, logging and performance optimization",
    ],
    technologies: [
      { label: "Node.js", icon: SiNodedotjs },
      { label: "Express.js", icon: SiExpress },
      { label: "FastAPI", icon: SiFastapi },
      { label: "Django", icon: SiDjango },
      { label: "REST API", icon: LuBraces },
      { label: "GraphQL", icon: SiGraphql },
      { label: "Socket.IO", icon: SiSocketdotio },
      { label: "WebRTC", icon: SiWebrtc },
      { label: "JWT", icon: SiJsonwebtokens },
      // { label: "RabbitMQ", icon: SiRabbitmq },
      // { label: "Celery", icon: SiCelery },
      { label: "Microservices", icon: LuBoxes },
    ],
  },
  {
    title: "Generative AI & RAG",
    tagline: "AI that gives real answers",
    icon: LuBrainCircuit,
    accent: "from-[#ffcf5a] to-[#f59a23]",
    image: "/expertise/generative-ai-rag.png",
    imageAlt:
      "Generative AI retrieval workflow connecting documents, vector search, and grounded answers",
    description:
      "LLM-powered backends and intelligent chatbots that retrieve relevant knowledge and turn it into useful answers.",
    capabilities: [
      "Knowledge assistants grounded in private documents",
      "Document ingestion, chunking and semantic retrieval",
      "Tool-using agents with memory and multi-step flows",
      "Vector search with hybrid ranking and filtering",
      "Evaluation, guardrails and hallucination control",
      "Streaming responses, tracing and cost monitoring",
    ],
    technologies: [
      { label: "LangChain", icon: SiLangchain },
      { label: "LangGraph", icon: SiLanggraph },
      { label: "RAG", icon: LuBot },
      { label: "Vector DB", icon: LuDatabaseZap },
      { label: "Hugging Face", icon: SiHuggingface },
      { label: "Qdrant", icon: SiQdrant },
      { label: "Prompt Engineering", icon: LuMessageSquareText },
      { label: "Ollama", icon: SiOllama },
      { label: "Embeddings", icon: LuNetwork },
      { label: "LLMs", icon: LuBrainCog },
    ],
  },
  {
    title: "AI & Computer Vision",
    tagline: "Teaching machines to see",
    icon: LuScanEye,
    accent: "from-[#ff8a3d] to-[#d9420c]",
    image: "/expertise/ai-computer-vision.png",
    imageAlt:
      "Computer vision system detecting, classifying, and analyzing visual objects",
    description:
      "Computer vision and image processing in Python, from image classification and object detection to deep learning model training and evaluation.",
    capabilities: [
      "Image classification, detection and segmentation",
      "OCR and intelligent document processing",
      "Dataset preparation, labeling and augmentation",
      "Transfer learning and custom model fine-tuning",
      "Benchmarking, error analysis and model evaluation",
      "Optimized inference services for production",
    ],
    technologies: [
      { label: "Python", icon: SiPython },
      { label: "PyTorch", icon: SiPytorch },
      { label: "TensorFlow", icon: SiTensorflow },
      { label: "OpenCV", icon: SiOpencv },
      { label: "NumPy", icon: SiNumpy },
      { label: "Scikit-learn", icon: SiScikitlearn },
      { label: "Jupyter", icon: SiJupyter },
      { label: "YOLO", icon: SiYolo },
      { label: "Keras", icon: SiKeras },
      { label: "ONNX", icon: SiOnnx },
    ],
  },
  {
    title: "Databases & Data",
    tagline: "Data, organized and dependable",
    icon: LuDatabase,
    accent: "from-[#f5a524] to-[#e2620f]",
    image: "/expertise/databases-data.png",
    imageAlt:
      "Connected database architecture with caching, search, analytics, and secure data flows",
    description:
      "Data models, database integrations, and caching that keep applications organized, responsive, and ready to grow.",
    capabilities: [
      "Relational and document database architecture",
      "Indexing, query tuning and performance profiling",
      "High-speed caching and session management",
      "ETL workflows and event-driven data processing",
      "Search, reporting and analytics foundations",
      "Safe migrations, backups and data integrity",
    ],
    technologies: [
      { label: "PostgreSQL", icon: SiPostgresql },
      { label: "MongoDB", icon: SiMongodb },
      { label: "Redis", icon: SiRedis },
      { label: "MySQL", icon: SiMysql },
      { label: "Elasticsearch", icon: SiElasticsearch },
      { label: "Kafka", icon: SiApachekafka },
      { label: "Supabase", icon: SiSupabase },
      { label: "SQLAlchemy", icon: SiSqlalchemy },
      { label: "Prisma", icon: SiPrisma },
      { label: "Firebase", icon: SiFirebase },
    ],
  },
  {
    title: "Cloud & DevOps",
    tagline: "Shipped, monitored, and scaled",
    icon: LuCloud,
    accent: "from-[#fbb836] to-[#f5671c]",
    image: "/expertise/cloud-devops.png",
    imageAlt:
      "Cloud and DevOps pipeline for automated deployment, monitoring, and scaling",
    description:
      "From containerized applications to cloud deployments, with automated delivery and infrastructure monitoring.",
    capabilities: [
      "Containerized applications and cloud deployments",
      "Automated CI/CD pipelines and release workflows",
      "Infrastructure as code for repeatable environments",
      "Kubernetes orchestration and service scaling",
      "Monitoring, centralized logs and alerting",
      "Reverse proxy, TLS and production hardening",
    ],
    technologies: [
      { label: "AWS", icon: FaAws },
      { label: "Docker", icon: SiDocker },
      { label: "Kubernetes", icon: SiKubernetes },
      { label: "GitHub Actions", icon: SiGithubactions },
      { label: "Terraform", icon: SiTerraform },
      { label: "Nginx", icon: SiNginx },
      { label: "Cloudflare", icon: SiCloudflare },
      { label: "Prometheus", icon: SiPrometheus },
      { label: "Grafana", icon: SiGrafana },
    ],
  },
];

const foundations = [
  {
    label: "Languages we work with",
    icon: LuCodeXml,
    detail: "JavaScript · TypeScript · Python · C++ · Java",
  },
  {
    label: "Quality built in",
    icon: LuShieldCheck,
    detail: "Jest · Cypress · Playwright · Code reviews · Web security",
  },
];

const Expertise = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActiveIndex(index);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (Number.isNaN(index)) return;

          setRevealedCards((current) => {
            if (current.has(index)) return current;
            const next = new Set(current);
            next.add(index);
            return next;
          });
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    cardRefs.current.forEach((el) => {
      if (!el) return;
      activeObserver.observe(el);
      revealObserver.observe(el);
    });

    return () => {
      activeObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const active = specialties[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-black/8 bg-home-tint py-20 transition-colors dark:border-white/10 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex items-center gap-4">
          <p className="shrink-0 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-ink dark:text-brand-amber">
            02 / What we bring to the table
          </p>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-black/10 dark:bg-white/10"
          />
        </div>

        <div className="mb-10 grid items-end gap-6 lg:mb-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <h2
            id="expertise-heading"
            className="text-[clamp(2.8rem,6.5vw,5.5rem)] font-semibold leading-none tracking-[-0.065em] text-ink dark:text-[#f5f3ed]"
          >
            Our services
            <span className="text-brand-ink dark:text-brand-soft">.</span>
          </h2>
          <p className="max-w-xl text-base leading-7 text-[#66635b] dark:text-white/65">
            The disciplines and technologies our team brings together to build
            SaaS platforms and AI-powered applications — from intelligent
            assistants and computer vision to the infrastructure behind them.
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12 xl:gap-16">
          <div className="hidden lg:sticky lg:top-28 lg:flex lg:flex-col">
            <div key={activeIndex} className="expertise-fade">
              <div className="flex items-center gap-3">
                <span
                  className={`grid size-10 place-items-center rounded-xl bg-gradient-to-br text-white ${active.accent}`}
                >
                  <ActiveIcon aria-hidden="true" className="size-5" />
                </span>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-ink dark:text-brand-soft">
                  {String(activeIndex + 1).padStart(2, "0")} / {active.title}
                </p>
              </div>
              <h3 className="mt-4 max-w-md text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-ink dark:text-[#f5f3ed] xl:text-4xl">
                {active.tagline}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-[#66635b] dark:text-white/60">
                {active.description}
              </p>

              <div className="relative mt-7 aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-dashed border-black/15 bg-black/[0.025] shadow-[0_28px_70px_-48px_rgba(17,13,7,0.55)] dark:border-white/15 dark:bg-white/[0.025]">
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(min-width: 1280px) 480px, 38vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r ${active.accent}`}
                />
              </div>
            </div>

            <div className="mt-7 flex items-center gap-1.5">
              {specialties.map((specialty, index) => (
                <button
                  type="button"
                  key={specialty.title}
                  aria-label={`Show ${specialty.title}`}
                  onClick={() =>
                    cardRefs.current[index]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    })
                  }
                  className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                    index === activeIndex
                      ? "bg-brand dark:bg-brand-soft"
                      : "bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            {specialties.map(
              (
                {
                  title,
                  tagline,
                  icon: Icon,
                  description,
                  capabilities,
                  technologies,
                  accent,
                },
                index,
              ) => {
                const isActive = index === activeIndex;
                const isRevealed = revealedCards.has(index);

                return (
                  <article
                    key={title}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    data-index={index}
                    data-revealed={isRevealed}
                    aria-labelledby={`expertise-card-${index}`}
                    className={`expertise-card group relative flex min-h-[36rem] min-w-0 flex-col overflow-hidden rounded-[1.5rem] border p-6 sm:p-8 ${
                      isActive
                        ? "border-brand/35 bg-[#fcfbf7] shadow-[0_32px_80px_-52px_rgba(247,128,31,0.8)] dark:border-brand-soft/35 dark:bg-[#1d160e]"
                        : "border-black/8 bg-[#faf9f5]/65 dark:border-white/10 dark:bg-[#1d160e]/65"
                    }`}
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r transition-transform duration-700 ${isActive ? "scale-x-100" : "scale-x-0"} ${accent}`}
                    />
                    <div className="relative flex items-start justify-between gap-6">
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-sm ${accent}`}
                        >
                          <Icon aria-hidden="true" className="size-5" />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#8a877e] dark:text-white/40">
                            Capability {String(index + 1).padStart(2, "0")}
                          </p>
                          <p className="mt-1 text-xs font-medium text-brand-ink dark:text-brand-amber">
                            {tagline}
                          </p>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="text-5xl font-semibold leading-none tracking-[-0.08em] text-black/[0.04] dark:text-white/[0.04]"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3
                      id={`expertise-card-${index}`}
                      className="relative mt-8 text-2xl font-semibold tracking-[-0.04em] text-ink dark:text-[#f5f3ed] sm:text-[1.75rem]"
                    >
                      {title}
                    </h3>
                    <p className="relative mt-3 max-w-xl text-sm leading-6 text-[#66635b] dark:text-white/60">
                      {description}
                    </p>

                    <ul
                      className="relative mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2"
                      aria-label={`What we build with ${title}`}
                    >
                      {capabilities.map((capability) => (
                        <li
                          key={capability}
                          className="flex items-start gap-3 text-sm font-medium text-[#393832] dark:text-white/80"
                        >
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/10 text-brand-ink dark:bg-brand-amber/10 dark:text-brand-amber">
                            <LuCheck aria-hidden="true" className="size-3" />
                          </span>
                          <span className="leading-5">{capability}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-auto border-t border-black/8 pt-6 dark:border-white/10">
                      <p className="mb-3 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8a877e] dark:text-white/35">
                        Core stack
                      </p>
                      <ul
                        aria-label={`${title} technologies`}
                        className="flex flex-wrap gap-2"
                      >
                        {technologies.map(({ label, icon: TechnologyIcon }) => (
                          <li
                            key={label}
                            title={label}
                            aria-label={label}
                            className="flex h-10 w-max items-center gap-2 whitespace-nowrap rounded-full border border-black/8 bg-white/65 px-3 text-[11px] font-semibold text-[#59564e] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-brand/5 dark:border-white/10 dark:bg-white/[0.045] dark:text-white/70 dark:hover:border-brand-amber/30 dark:hover:bg-brand-amber/5"
                          >
                            <TechnologyIcon
                              aria-hidden="true"
                              className="size-[1.1rem] text-brand-ink dark:text-brand-amber"
                            />
                            <span>{label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              },
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-y border-black/10 py-6 dark:border-white/10 md:grid-cols-2 md:gap-10">
          {foundations.map(({ label, icon: Icon, detail }) => (
            <div key={label} className="flex items-start gap-3">
              <Icon
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-brand-ink dark:text-brand-soft"
              />
              <div>
                <p className="text-sm font-semibold text-[#393832] dark:text-white/85">
                  {label}
                </p>
                <p className="mt-1.5 text-xs leading-6 text-[#77746b] dark:text-white/60">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#66635b] dark:text-white/60">
            Have a project that brings these together?
            <span className="mt-1 block font-semibold text-ink dark:text-[#f5f3ed] sm:ml-1.5 sm:mt-0 sm:inline">
              Let&apos;s build it.
            </span>
          </p>
          <Link
            href="/#contact"
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:bg-[#f5f3ed] dark:text-ink dark:hover:bg-brand-amber"
          >
            <LuMail aria-hidden="true" className="size-4" />
            Start a project
            <LuArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
