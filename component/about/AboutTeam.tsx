import Reveal from "@/component/ui/Reveal";
import SectionHeader from "@/component/ui/SectionHeader";
import { team, type TeamMember } from "@/lib/team";
import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa";

/**
 * Shown until a member has a photo: a head-and-shoulders avatar on white, framed like the photos
 * (head top at 9%, head about half the card) so it sits evenly beside them.
 */
const AvatarPlaceholder = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 400 500"
    preserveAspectRatio="xMidYMin slice"
    className="absolute inset-0 -z-20 size-full transition-transform duration-700 group-hover:scale-[1.04]"
  >
    <path
      fill="#e4ded5"
      d="M-40 500 C-40 404 46 356 140 342 C158 339 168 328 170 312 L170 262 L230 262 L230 312 C232 328 242 339 260 342 C354 356 440 404 440 500 Z"
    />
    <ellipse cx="200" cy="162" rx="98" ry="112" fill="#e4ded5" />
  </svg>
);

/** One portrait card per member: photo, with tag, name, role and bio over a dark fade. */
const MemberCard = ({ member, priority = false }: { member: TeamMember; priority?: boolean }) => (
  <article className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[28px] bg-[#0a0705] p-6 text-white shadow-[0_40px_80px_-48px_rgba(17,13,7,0.7)] sm:p-7">
    {/* White backdrop, matching the white studio photos; seen behind cut-out photos and avatars. */}
    <span aria-hidden="true" className="absolute inset-0 -z-30 bg-white" />
    {member.photo ? (
      <Image
        src={member.photo}
        alt={`Portrait of ${member.name}`}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        className="-z-20 object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
      />
    ) : (
      <AvatarPlaceholder />
    )}
    <span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-gradient-to-t from-[#0a0705] via-[#0a0705]/70 to-transparent"
    />

    <span
      className="absolute left-6 top-6 rounded-full bg-[#0a0705]/75 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md sm:left-7 sm:top-7"
    >
      {member.tag ?? member.role}
    </span>

    {member.linkedin && (
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${member.name} on LinkedIn`}
        className="absolute right-6 top-6 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-[#0a0705]/75 backdrop-blur-md transition-colors hover:border-brand-amber hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:right-7 sm:top-7"
      >
        <FaLinkedinIn aria-hidden="true" className="size-4" />
      </a>
    )}

    <h3 className="text-2xl font-medium tracking-[-0.03em] sm:text-[26px]">{member.name}</h3>
    <p className="mt-1 text-sm font-medium text-brand-amber">{member.role}</p>
    <p className="mt-3 line-clamp-3 min-h-18 text-[15px] leading-6 text-white/70">{member.bio}</p>
  </article>
);

/** Circle and figure colours for the avatars in the closing line, light to dark. */
const moreAvatars = [
  { circle: "#ffffff", figure: "#e4ded5" },
  { circle: "#fde3c8", figure: "#f3b787" },
  { circle: "#fbb836", figure: "#fde2a4" },
  { circle: "#f7801f", figure: "#fcc799" },
];

/**
 * The grid's last cell, beside the last member: the cards show part of the team, not everyone.
 * It spans the columns the members leave empty in the last row (a full row when none are left).
 */
const smSpan = team.length % 2 === 0 ? "sm:col-span-2" : "sm:col-span-1";
const lgSpan = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][team.length % 3];

const ManyMore = () => (
  <div className="flex h-full min-h-56 flex-col items-center justify-center gap-4 rounded-[28px] border border-foreground/10 bg-foreground/[0.03] p-8 text-center sm:p-10 lg:flex-row lg:gap-6 lg:text-left">
    <div aria-hidden="true" className="flex shrink-0 -space-x-4">
      {moreAvatars.map(({ circle, figure }) => (
        <svg
          key={circle}
          viewBox="0 0 56 56"
          className="size-14 rounded-full ring-4 ring-background"
        >
          <rect width="56" height="56" fill={circle} />
          <circle cx="28" cy="22" r="9" fill={figure} />
          <path d="M8 56c0-13 8-20 20-20s20 7 20 20Z" fill={figure} />
        </svg>
      ))}
    </div>
    <div>
      <p className="text-[30px] font-medium leading-tight tracking-[-0.035em] text-foreground sm:text-4xl">
        And many more
        <span aria-hidden="true" className="text-brand">
          ++
        </span>
      </p>
      <p className="mt-1.5 text-balance text-[15px] leading-6 text-foreground/65">
        These are just some of the people behind your project.
      </p>
    </div>
  </div>
);

const AboutTeam = () => (
  <section
    id="team"
    aria-labelledby="about-team-heading"
    className="scroll-mt-28 bg-background section-py"
  >
    <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
      <Reveal>
        <SectionHeader
          id="about-team-heading"
          eyebrow="Our team"
          title={
            <>
              The people behind the work —{" "}
              <span className="text-[#9a978e]">one team, every skill you need.</span>
            </>
          }
          description="Strategy, engineering, design, marketing and operations, working together on your product every week."
        />
      </Reveal>

      <ul className="section-gap grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {team.map((member, index) => (
          <Reveal as="li" key={member.name} delay={(index % 3) * 100}>
            <MemberCard member={member} priority={index === 0} />
          </Reveal>
        ))}
        <Reveal as="li" delay={(team.length % 3) * 100} className={`${smSpan} ${lgSpan}`}>
          <ManyMore />
        </Reveal>
      </ul>
    </div>
  </section>
);

export default AboutTeam;
