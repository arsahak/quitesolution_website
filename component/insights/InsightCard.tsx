import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { LuArrowUpRight, LuImageOff } from "react-icons/lu";

export type InsightCardData = {
  key: string;
  href: string;
  title: string;
  description?: string;
  category: string;
  date: string;
  image?: StaticImageData | string;
};

/** Article card used on the home page and under each article. */
const InsightCard = ({ insight }: { insight: InsightCardData }) => (
  <Link
    href={insight.href}
    className="group flex h-full flex-col rounded-[28px] border border-black/[0.08] bg-white p-2.5 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_28px_60px_-30px_rgba(17,13,7,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
  >
    <div className="relative aspect-[16/11] overflow-hidden rounded-[20px] bg-home-tint">
      {insight.image ? (
        <Image
          src={insight.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-brand-ink/40">
          <LuImageOff aria-hidden="true" className="size-8" />
        </div>
      )}
      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink backdrop-blur-md">
        {insight.category}
      </span>
    </div>

    <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4 sm:pb-4">
      <div className="pb-6">
        <p className="text-sm font-medium text-[#9a978e]">{insight.date}</p>
        <h3 className="mt-2 line-clamp-2 text-xl font-medium leading-snug tracking-[-0.015em] text-ink">
          {insight.title}
        </h3>
        {insight.description && (
          <p className="mt-2.5 line-clamp-2 text-[15px] leading-6 text-[#6f6c64]">
            {insight.description}
          </p>
        )}
      </div>
      <span className="mt-auto flex items-center justify-between gap-4 border-t border-black/[0.06] pt-5 text-[15px] font-semibold text-ink transition-colors group-hover:text-brand-ink">
        Read article
        <span className="grid size-10 place-items-center rounded-full border-2 border-brand/15 text-brand-ink transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
          <span aria-hidden="true" className="relative block size-4 overflow-hidden">
            <LuArrowUpRight className="absolute inset-0 size-full transition-transform duration-300 group-hover:-translate-y-5 group-hover:translate-x-5" />
            <LuArrowUpRight className="absolute inset-0 size-full -translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
          </span>
        </span>
      </span>
    </div>
  </Link>
);

export default InsightCard;
