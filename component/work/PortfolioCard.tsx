"use client";

import type { Portfolio } from "@/app/actions/portfolio";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { FaAward } from "react-icons/fa6";
import { LuArrowUpRight, LuImageOff } from "react-icons/lu";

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

const PortfolioCard = ({ portfolio, showcase = false }: { portfolio: Portfolio; showcase?: boolean }) => {
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const video = portfolio.projectVideo;
  const youTubeId =
    video?.source === "youtube" && video.url
      ? getYouTubeEmbedId(video.url)
      : null;
  const showVideo = hovered && videoReady;

  const handleEnter = () => {
    setHovered(true);
    if (video?.source === "upload") videoRef.current?.play().catch(() => {});
  };

  const handleLeave = () => {
    setHovered(false);
    setVideoReady(false);
    if (video?.source === "upload" && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <Link
      href={`/work/${portfolio.slug}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`group flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white/70 shadow transition-shadow duration-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:border-white/10 dark:bg-white/[0.03] ${showcase ? "lg:grid lg:grid-cols-[1.15fr_1fr]" : ""}`}
    >
      <div className={`relative aspect-video w-full overflow-hidden bg-black/5 dark:bg-white/5 ${showcase ? "lg:aspect-auto lg:min-h-80" : ""}`}>
        {portfolio.featureImage ? (
          <Image
            src={portfolio.featureImage}
            alt={portfolio.title}
            fill
            sizes={showcase ? "(max-width: 1024px) 100vw, 650px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
            className={`object-cover transition-all duration-500 group-hover:scale-[1.05] ${
              showVideo ? "opacity-0" : "opacity-100"
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#c8c5ba] dark:text-white/15">
            <LuImageOff size={32} />
          </div>
        )}

        {video?.source === "upload" && video.url && (
          <video
            ref={videoRef}
            src={video.url}
            muted
            loop
            playsInline
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
            preload="none"
            onCanPlay={() => setVideoReady(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 [&::-webkit-media-controls]:hidden [&::-webkit-media-controls-start-playback-button]:hidden ${
              showVideo ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {video?.source === "youtube" && youTubeId && hovered && (
          <iframe
            src={`https://www.youtube.com/embed/${youTubeId}?autoplay=1&mute=1&loop=1&playlist=${youTubeId}&controls=0&modestbranding=1&playsinline=1&rel=0&fs=0&disablekb=1&iv_load_policy=3&cc_load_policy=0`}
            title=""
            aria-hidden="true"
            tabIndex={-1}
            allow="autoplay; encrypted-media"
            onLoad={() => setVideoReady(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full scale-125 border-0 transition-opacity duration-300 ${
              showVideo ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <span className="pointer-events-none absolute bottom-3 left-3 grid size-9 translate-y-2 place-items-center rounded-full bg-white text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <LuArrowUpRight size={16} />
        </span>

        {portfolio.isBestProject && (
          <span
            title="Best Project"
            aria-label="Best Project"
            className="absolute right-3 top-3 text-[#f5b700] drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]"
          >
            <FaAward size={22} />
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${showcase ? "p-6 sm:p-8 lg:justify-center lg:p-10" : "p-5"}`}>
        <h3 className={`font-semibold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-brand-ink dark:text-[#f5f3ed] ${showcase ? "text-xl sm:text-2xl lg:text-[1.75rem]" : "text-lg"}`}>
          {portfolio.title}
        </h3>
        {portfolio.shortDescription && (
          <p className={`text-sm leading-6 text-[#77746b] dark:text-white/55 ${showcase ? "mt-4 line-clamp-4" : "mt-2 line-clamp-2"}`}>
            {portfolio.shortDescription}
          </p>
        )}
        {showcase && (
          <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink dark:text-brand-soft">
            Explore project
            <LuArrowUpRight aria-hidden="true" className="size-4" />
          </span>
        )}
      </div>
    </Link>
  );
};

export default PortfolioCard;
