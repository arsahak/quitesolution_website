import Link from "next/link";
import RollText from "./RollText";

const variants = {
  dark: "bg-ink text-white hover:bg-brand hover:text-ink focus-visible:ring-offset-2",
  brand: "bg-brand text-ink hover:bg-brand-amber focus-visible:ring-offset-2",
  outline: "border-2 border-ink/15 text-ink hover:border-brand focus-visible:ring-offset-2",
  light: "bg-white text-ink hover:bg-brand-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
};

/** Pill button with the letter-roll hover, used across the home page. */
const RollLink = ({
  href,
  text,
  variant = "dark",
  className = "",
}: {
  href: string;
  text: string;
  variant?: keyof typeof variants;
  className?: string;
}) => (
  <Link
    href={href}
    className={`roll-trigger inline-flex h-13 items-center justify-center rounded-full px-8 text-sm font-bold uppercase tracking-[3px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:h-14 ${variants[variant]} ${className}`}
  >
    <RollText text={text} />
  </Link>
);

export default RollLink;
