"use client";

import {
  Portfolio,
  PortfolioCategoryRef,
  getPortfolioAction,
} from "@/app/actions/portfolio";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FaAws,
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import {
  LuArrowLeft,
  LuArrowUpRight,
  LuBot,
  LuBoxes,
  LuBraces,
  LuCheck,
  LuCode,
  LuCopy,
  LuDatabaseZap,
  LuGithub,
  LuNetwork,
  LuPlay,
  LuSparkles,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import {
  SiAnthropic,
  SiApachekafka,
  SiAuth0,
  SiCelery,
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
  SiGooglegemini,
  SiGrafana,
  SiGraphql,
  SiHuggingface,
  SiJsonwebtokens,
  SiKubernetes,
  SiLangchain,
  SiLanggraph,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOllama,
  SiPostgresql,
  SiPrisma,
  SiPrometheus,
  SiPython,
  SiQdrant,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiRedux,
  SiSocketdotio,
  SiSqlalchemy,
  SiSupabase,
  SiSwagger,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiWebrtc,
} from "react-icons/si";

const TECH_ICON_MAP: Record<string, IconType> = {
  react: SiReact,
  "react native": SiReact,
  "next.js": SiNextdotjs,
  nextjs: SiNextdotjs,
  expo: SiExpo,
  typescript: SiTypescript,
  "tailwind css": SiTailwindcss,
  tailwindcss: SiTailwindcss,
  "redux toolkit": SiRedux,
  redux: SiRedux,
  "framer motion": SiFramer,
  "auth.js": SiAuth0,
  "node.js": SiNodedotjs,
  nodejs: SiNodedotjs,
  "express.js": SiExpress,
  expressjs: SiExpress,
  nestjs: SiNestjs,
  python: SiPython,
  fastapi: SiFastapi,
  django: SiDjango,
  "rest api": LuBraces,
  graphql: SiGraphql,
  "socket.io": SiSocketdotio,
  websocket: SiSocketdotio,
  jwt: SiJsonwebtokens,
  webrtc: SiWebrtc,
  microservices: LuBoxes,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  mysql: SiMysql,
  elasticsearch: SiElasticsearch,
  kafka: SiApachekafka,
  supabase: SiSupabase,
  sqlalchemy: SiSqlalchemy,
  prisma: SiPrisma,
  firebase: SiFirebase,
  "vector db": LuDatabaseZap,
  "openai api": LuSparkles,
  openai: LuSparkles,
  llms: LuSparkles,
  langchain: SiLangchain,
  langgraph: SiLanggraph,
  rag: LuBot,
  embeddings: LuNetwork,
  "hugging face": SiHuggingface,
  huggingface: SiHuggingface,
  qdrant: SiQdrant,
  ollama: SiOllama,
  anthropic: SiAnthropic,
  "gemini api": SiGooglegemini,
  gemini: SiGooglegemini,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  aws: FaAws,
  terraform: SiTerraform,
  "github actions": SiGithubactions,
  nginx: SiNginx,
  cloudflare: SiCloudflare,
  grafana: SiGrafana,
  prometheus: SiPrometheus,
  celery: SiCelery,
  rabbitmq: SiRabbitmq,
  openapi: SiSwagger,
  swagger: SiSwagger,
};

const getTechIcon = (name: string): IconType =>
  TECH_ICON_MAP[name.trim().toLowerCase()] || LuCode;

const getYouTubeEmbedId = (url: string): string | null => {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be"))
      return parsed.pathname.slice(1) || null;
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname === "/watch") return parsed.searchParams.get("v");
      if (parsed.pathname.startsWith("/embed/"))
        return parsed.pathname.split("/embed/")[1] || null;
    }
    return null;
  } catch {
    return null;
  }
};

type MediaItem =
  | { type: "image"; src: string }
  | { type: "video"; source: "upload" | "youtube"; url: string };

const categoryNames = (category: Portfolio["category"]): string[] =>
  (category || [])
    .map((item) =>
      typeof item === "string" ? "" : (item as PortfolioCategoryRef)?.name || "",
    )
    .filter(Boolean);

const techStackEntries = (techStack: Portfolio["techStack"]) =>
  Object.entries(techStack || {}).filter(([, items]) => items?.length);

const formatDate = (value?: string) =>
  value
    ? new Date(value).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      })
    : "";

const statusLabels: Record<Portfolio["projectStatus"], string> = {
  ongoing: "Ongoing",
  completed: "Completed",
  maintenance: "Maintenance",
  upcoming: "Upcoming",
};

const BINARY_WATERMARK = "01001010 00110010 01010011 01000101 00100000 "
  .repeat(4)
  .concat("01000010 01010101 01001001 01001100 01000100 00100000 ".repeat(4))
  .repeat(6);

const PortfolioDetails = () => {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";

  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(Boolean(slug));
  const [error, setError] = useState<string | null>(
    slug ? null : "No project selected.",
  );
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;

    (async () => {
      setLoading(true);
      const res = await getPortfolioAction(slug);
      if (cancelled) return;

      if (res.ok && res.data) {
        setPortfolio(res.data);
        setActiveMediaIndex(0);
        setShareUrl(window.location.href);
      } else {
        setError(res.error || "Project not found.");
      }
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="border-b border-black/8 bg-[#f7f5ef] transition-colors dark:border-white/10 dark:bg-ink">
        <div className="h-44 w-full animate-pulse bg-black/10 dark:bg-white/10 sm:h-52 lg:h-60" />
        <div className="mx-auto w-full max-w-7xl animate-pulse px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[4fr_1fr]">
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-4 w-full rounded bg-black/5 dark:bg-white/5" />
              ))}
            </div>
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-4 w-full rounded bg-black/5 dark:bg-white/5" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !portfolio) {
    return (
      <section className="border-b border-black/8 bg-[#f7f5ef] py-20 transition-colors dark:border-white/10 dark:bg-ink sm:py-24">
        <div className="mx-auto w-full max-w-4xl px-5 text-center sm:px-8 lg:px-10">
          <p className="text-sm text-[#8a877e] dark:text-white/40">
            {error || "Could not load this project."}
          </p>
          <Link
            href="/work"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-ink hover:underline"
          >
            <LuArrowLeft size={16} /> Back to Work
          </Link>
        </div>
      </section>
    );
  }

  const links = (portfolio.projectLinks || []).filter((link) => link.url);
  const gallery = portfolio.galleryImages || [];
  const techStack = techStackEntries(portfolio.techStack);
  const categories = categoryNames(portfolio.category);

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareLinks = shareUrl
    ? [
        {
          name: "WhatsApp",
          icon: FaWhatsapp,
          color: "#25D366",
          href: `https://wa.me/?text=${encodeURIComponent(`${portfolio.title} ${shareUrl}`)}`,
        },
        {
          name: "Facebook",
          icon: FaFacebookF,
          color: "#1877F2",
          href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
        },
        {
          name: "X",
          icon: FaXTwitter,
          color: "#000000",
          href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(portfolio.title)}`,
        },
        {
          name: "LinkedIn",
          icon: FaLinkedinIn,
          color: "#0A66C2",
          href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
        },
      ]
    : [];

  const mediaItems: MediaItem[] = [
    ...(portfolio.projectVideo?.url
      ? [
          {
            type: "video" as const,
            source: portfolio.projectVideo.source,
            url: portfolio.projectVideo.url,
          },
        ]
      : []),
    ...(portfolio.featureImage
      ? [{ type: "image" as const, src: portfolio.featureImage }]
      : []),
    ...gallery.map((src) => ({ type: "image" as const, src })),
  ];
  const activeMedia = mediaItems[activeMediaIndex] ?? mediaItems[0];

  return (
    <section className="border-b border-black/8 bg-[#f7f5ef] transition-colors dark:border-white/10 dark:bg-ink">
      <div className="relative h-44 w-full overflow-hidden bg-linear-to-br from-[#20163d] via-ink to-[#0d1f16] sm:h-52 lg:h-60">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-20 size-64 rounded-full border-[3rem] border-brand/15"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -left-10 size-56 rounded-full bg-brand-amber/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 select-none overflow-hidden whitespace-pre-wrap break-all font-mono text-[11px] leading-6 text-white/10"
        >
          {BINARY_WATERMARK}
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/70 via-black/45 to-black/30"
        />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
          <Link
            href="/work"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            <LuArrowLeft size={16} /> Back to Work
          </Link>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-amber">
              {categories.join(" · ") || "Project"}
            </p>
            <h1 className="mt-2 max-w-4xl text-[clamp(1.8rem,4.2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-white">
              {portfolio.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        {/* 80 / 20 layout: main details left, project info + tech stack sidebar right */}
        <div className="grid gap-10 lg:grid-cols-[4fr_1fr] lg:gap-14">
          {/* Main content */}
          <div className="min-w-0">
            {mediaItems.length > 0 && (
              <div>
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-black/10 bg-black dark:border-white/10">
                  {activeMedia?.type === "video" ? (
                    activeMedia.source === "youtube" &&
                    getYouTubeEmbedId(activeMedia.url) ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${getYouTubeEmbedId(activeMedia.url)}`}
                        title={portfolio.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full border-0"
                      />
                    ) : (
                      <video
                        key={activeMedia.url}
                        src={activeMedia.url}
                        controls
                        playsInline
                        className="absolute inset-0 h-full w-full object-contain"
                      />
                    )
                  ) : activeMedia?.type === "image" ? (
                    <Image
                      src={activeMedia.src}
                      alt={portfolio.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 62vw"
                      className="object-cover"
                      priority
                    />
                  ) : null}
                </div>

                {mediaItems.length > 1 && (
                  <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                    {mediaItems.map((item, index) => (
                      <button
                        key={item.type === "video" ? item.url : item.src}
                        type="button"
                        onClick={() => setActiveMediaIndex(index)}
                        aria-pressed={activeMediaIndex === index}
                        aria-label={
                          item.type === "video"
                            ? "Play project video"
                            : `View image ${index + 1}`
                        }
                        className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                          activeMediaIndex === index
                            ? "border-brand dark:border-brand-amber"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        {item.type === "video" ? (
                          <div className="flex h-full w-full items-center justify-center bg-ink text-white">
                            <LuPlay aria-hidden="true" size={18} />
                          </div>
                        ) : (
                          <Image
                            src={item.src}
                            alt=""
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {portfolio.keyFeatures?.length > 0 && (
              <div className="mt-10">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#96938a] dark:text-white/35">
                  Key Features
                </h3>
                <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {portfolio.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-[#3b3933] dark:text-white/70"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-amber" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {portfolio.overview && (
              <div
                className={`prose prose-sm prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-[-0.02em] prose-headings:text-ink dark:prose-headings:text-[#f5f3ed] prose-headings:mt-6 prose-headings:mb-2 prose-p:my-3 prose-p:text-[#3b3933] dark:prose-p:text-white/75 prose-a:text-brand-ink hover:prose-a:text-brand-ink dark:prose-a:text-brand-soft prose-strong:text-ink dark:prose-strong:text-white prose-ul:my-3 prose-li:my-1 prose-li:text-[#3b3933] dark:prose-li:text-white/75 prose-li:marker:text-brand-ink dark:prose-li:marker:text-brand-amber ${
                  portfolio.keyFeatures?.length > 0
                    ? "border-t border-black/10 pt-8 dark:border-white/10"
                    : ""
                }`}
                dangerouslySetInnerHTML={{ __html: portfolio.overview }}
              />
            )}

            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-black/10 pt-8 dark:border-white/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#96938a] dark:text-white/35">
                Share
              </span>
              {shareLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Share on ${social.name}`}
                  style={{ backgroundColor: social.color }}
                  className="flex size-9 items-center justify-center rounded-full text-white transition-opacity hover:opacity-85"
                >
                  <social.icon size={14} />
                </a>
              ))}
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-[#393832] transition-colors hover:border-brand hover:text-brand-ink dark:border-white/10 dark:text-white/70 dark:hover:border-brand-soft dark:hover:text-brand-soft"
              >
                {copied ? (
                  <>
                    <LuCheck size={15} /> Copied
                  </>
                ) : (
                  <>
                    <LuCopy size={15} /> Copy link
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#96938a] dark:text-white/35">
                Project Info
              </h3>
              <dl className="mt-4 space-y-4 border-t border-black/10 pt-4 dark:border-white/10">
                <div>
                  <dt className="text-xs text-[#8a877e] dark:text-white/40">Status</dt>
                  <dd className="mt-1 inline-flex rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-[#393832] dark:bg-white/10 dark:text-white/70">
                    {statusLabels[portfolio.projectStatus]}
                  </dd>
                </div>
                {portfolio.startDate && (
                  <div>
                    <dt className="text-xs text-[#8a877e] dark:text-white/40">Timeline</dt>
                    <dd className="mt-1 text-sm font-medium text-[#3b3933] dark:text-white/70">
                      {formatDate(portfolio.startDate)}
                      {portfolio.endDate ? ` – ${formatDate(portfolio.endDate)}` : ""}
                    </dd>
                  </div>
                )}
                {categories.length > 0 && (
                  <div>
                    <dt className="text-xs text-[#8a877e] dark:text-white/40">Category</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {categories.map((name) => (
                        <span
                          key={name}
                          className="rounded-full bg-black/5 px-2.5 py-1 text-xs font-medium text-[#393832] dark:bg-white/10 dark:text-white/70"
                        >
                          {name}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {techStack.length > 0 && (
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#96938a] dark:text-white/35">
                  Tech Stack
                </h3>
                <div className="mt-4 space-y-4 border-t border-black/10 pt-4 dark:border-white/10">
                  {techStack.map(([key, items]) => (
                    <div key={key}>
                      <p className="text-xs capitalize text-[#8a877e] dark:text-white/40">
                        {key}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {(items as string[]).map((item) => {
                          const TechIcon = getTechIcon(item);
                          return (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/60 px-3 py-1.5 text-xs font-medium text-[#393832] dark:border-white/10 dark:bg-white/5 dark:text-white/70"
                            >
                              <TechIcon
                                aria-hidden="true"
                                className="size-3.5 text-brand-ink dark:text-brand-soft"
                              />
                              {item}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {links.length > 0 && (
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#96938a] dark:text-white/35">
                  Project Links
                </h3>
                <div className="mt-4 flex flex-col gap-3 border-t border-black/10 pt-4 dark:border-white/10">
                  {links.map((link, index) => (
                    <div
                      key={`${link.type}-${index}`}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-xs capitalize text-[#8a877e] dark:text-white/40">
                        {link.type}
                      </span>
                      <span className="flex items-center gap-3">
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${link.type}`}
                          className="text-ink transition-colors hover:text-brand-ink dark:text-white/85 dark:hover:text-brand-soft"
                        >
                          <LuArrowUpRight size={14} />
                        </a>
                        {link.githubRepoUrl && (
                          <a
                            href={link.githubRepoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${link.type} source`}
                            className="text-ink transition-colors hover:text-brand-ink dark:text-white/85 dark:hover:text-brand-soft"
                          >
                            <LuGithub size={14} />
                          </a>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default PortfolioDetails;
