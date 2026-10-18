"use client";

import {
  Insight,
  InsightCategoryRef,
  getInsightAction,
  listInsightsAction,
} from "@/app/actions/insights";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { LuArrowLeft, LuCheck, LuCopy, LuImageOff } from "react-icons/lu";

const categoryNames = (category: Insight["category"]): string[] =>
  (category || [])
    .map((item) =>
      typeof item === "string" ? "" : (item as InsightCategoryRef)?.name || "",
    )
    .filter(Boolean);

const categoryId = (category: Insight["category"]): string | undefined =>
  category.find(
    (item): item is InsightCategoryRef => typeof item !== "string",
  )?._id;

const formatDate = (value?: string) =>
  value
    ? new Date(value).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

const BINARY_WATERMARK = "01001010 00110010 01010011 01000101 00100000 "
  .repeat(4)
  .concat("01000010 01010101 01001001 01001100 01000100 00100000 ".repeat(4))
  .repeat(6);

const RelatedInsightCard = ({ insight }: { insight: Insight }) => (
  <Link
    href={`/insights/${insight.slug}`}
    className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white/70 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-white/10 dark:bg-white/[0.03]"
  >
    <div className="relative aspect-video w-full overflow-hidden bg-black/5 dark:bg-white/5">
      {insight.featureImage ? (
        <Image
          src={insight.featureImage}
          alt={insight.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[#c8c5ba] dark:text-white/15">
          <LuImageOff size={28} />
        </div>
      )}
    </div>
    <div className="flex flex-1 flex-col p-5">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-ink dark:text-brand-amber">
        {categoryNames(insight.category)[0] || "Insight"}
      </span>
      <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-brand-ink dark:text-[#f5f3ed]">
        {insight.title}
      </h3>
    </div>
  </Link>
);

const InsightsDetails = () => {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";

  const [insight, setInsight] = useState<Insight | null>(null);
  const [loading, setLoading] = useState(Boolean(slug));
  const [error, setError] = useState<string | null>(
    slug ? null : "No insight selected.",
  );
  const [related, setRelated] = useState<Insight[]>([]);
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;

    (async () => {
      setLoading(true);
      const res = await getInsightAction(slug);
      if (cancelled) return;

      if (res.ok && res.data) {
        setInsight(res.data);
        setShareUrl(window.location.href);
      } else {
        setError(res.error || "Insight not found.");
      }
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!insight) return;
    let cancelled = false;

    (async () => {
      const res = await listInsightsAction({
        limit: 4,
        visibility: "published",
        category: categoryId(insight.category),
      });
      if (cancelled || !res.ok || !res.data) return;

      let items = res.data.insights.filter((item) => item.slug !== insight.slug);

      if (items.length === 0) {
        const fallback = await listInsightsAction({
          limit: 4,
          visibility: "published",
        });
        if (cancelled) return;
        if (fallback.ok && fallback.data) {
          items = fallback.data.insights.filter(
            (item) => item.slug !== insight.slug,
          );
        }
      }

      setRelated(items.slice(0, 3));
    })();

    return () => {
      cancelled = true;
    };
  }, [insight]);

  if (loading) {
    return (
      <section className="border-b border-black/8 bg-[#f7f5ef] transition-colors dark:border-white/10 dark:bg-ink">
        <div className="h-44 w-full animate-pulse bg-black/10 dark:bg-white/10 sm:h-52 lg:h-60" />
        <div className="mx-auto w-full max-w-7xl animate-pulse px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="aspect-video w-full rounded-2xl bg-black/5 dark:bg-white/5" />
          <div className="mt-8 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-4 w-full rounded bg-black/5 dark:bg-white/5" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || !insight) {
    return (
      <section className="border-b border-black/8 bg-[#f7f5ef] py-20 transition-colors dark:border-white/10 dark:bg-ink sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 text-center sm:px-8 lg:px-10">
          <p className="text-sm text-[#8a877e] dark:text-white/40">
            {error || "Could not load this insight."}
          </p>
          <Link
            href="/insights"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-ink hover:underline"
          >
            <LuArrowLeft size={16} /> Back to Insights
          </Link>
        </div>
      </section>
    );
  }

  const categories = categoryNames(insight.category);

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
          href: `https://wa.me/?text=${encodeURIComponent(`${insight.title} ${shareUrl}`)}`,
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
          href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(insight.title)}`,
        },
        {
          name: "LinkedIn",
          icon: FaLinkedinIn,
          color: "#0A66C2",
          href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
        },
      ]
    : [];

  return (
    <section className="border-b border-black/8 bg-[#f7f5ef] transition-colors dark:border-white/10 dark:bg-ink">
      <div className="relative flex min-h-44 w-full flex-col overflow-hidden bg-linear-to-br from-[#20163d] via-ink to-[#0d1f16] sm:min-h-52 lg:min-h-60">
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

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
          <Link
            href="/insights"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            <LuArrowLeft size={16} /> Back to Insights
          </Link>

          <div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-brand-amber">
              <span>{categories.join(" · ") || "Insight"}</span>
              {insight.createdAt && (
                <span className="text-white/50">
                  {formatDate(insight.createdAt)}
                </span>
              )}
            </div>
            <h1 className="mt-2 max-w-3xl text-[clamp(1.8rem,4.2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-white">
              {insight.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:px-10">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-black/10 bg-white/60 dark:border-white/10 dark:bg-white/5">
          {insight.featureImage ? (
            <Image
              src={insight.featureImage}
              alt={insight.title}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#c8c5ba] dark:text-white/15">
              <LuImageOff size={40} />
            </div>
          )}
        </div>

        {insight.shortDescription && (
          <p className="mt-8 text-lg leading-8 text-[#66635b] dark:text-white/55">
            {insight.shortDescription}
          </p>
        )}

        {insight.description && (
          <div
            className="prose prose-sm prose-neutral mt-8 max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-[-0.02em] prose-headings:text-ink dark:prose-headings:text-[#f5f3ed] prose-headings:mt-6 prose-headings:mb-2 prose-p:my-3 prose-p:text-[#3b3933] dark:prose-p:text-white/75 prose-a:text-brand-ink dark:prose-a:text-brand-soft prose-strong:text-ink dark:prose-strong:text-white prose-ul:my-3 prose-li:my-1 prose-li:text-[#3b3933] dark:prose-li:text-white/75 prose-li:marker:text-brand-ink dark:prose-li:marker:text-brand-amber"
            dangerouslySetInnerHTML={{ __html: insight.description }}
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

        {related.length > 0 && (
          <div className="mt-16 border-t border-black/10 pt-10 dark:border-white/10">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#96938a] dark:text-white/35">
              More Insights
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <RelatedInsightCard key={item._id} insight={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default InsightsDetails;
