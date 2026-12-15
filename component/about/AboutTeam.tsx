import Reveal from "@/component/ui/Reveal";
import SectionHeader from "@/component/ui/SectionHeader";
import { initials, team, type TeamMember } from "@/lib/team";
import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa";

const brandGradient = "bg-[linear-gradient(150deg,#fbb836_0%,#f7801f_55%,#f5671c_100%)]";

const Avatar = ({ member, large = false }: { member: TeamMember; large?: boolean }) =>
  member.photo ? (
    <Image
      src={member.photo}
      alt={`Portrait of ${member.name}`}
      sizes="64px"
      className={`${large ? "size-16" : "size-14"} shrink-0 rounded-2xl object-cover`}
    />
  ) : (
    <span
      aria-hidden="true"
      className={`grid ${large ? "size-16 text-xl" : "size-14 text-lg"} shrink-0 place-items-center rounded-2xl ${brandGradient} font-semibold tracking-[-0.02em] text-ink shadow-[0_14px_30px_-12px_rgba(247,128,31,0.8)] transition-transform duration-300 group-hover:-rotate-6`}
    >
      {initials(member.name)}
    </span>
  );

/** The founder: a tall photo card with name and role over the picture. */
const FeaturedCard = ({ member }: { member: TeamMember }) => (
  <article className="group relative isolate flex h-full min-h-[30rem] flex-col justify-end overflow-hidden rounded-[32px] bg-[#0a0705] p-6 text-white shadow-[0_40px_80px_-44px_rgba(17,13,7,0.7)] sm:p-8">
    {member.photo ? (
      <Image
        src={member.photo}
        alt={`Portrait of ${member.name}`}
        fill
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="-z-20 object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
    ) : (
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-20 grid place-items-center ${brandGradient} text-[8rem] font-semibold text-ink/80`}
      >
        {initials(member.name)}
      </span>
    )}
    <span
      aria-hidden="true"
      className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a0705] via-[#0a0705]/55 to-transparent"
    />

    <span className={`w-fit rounded-full ${brandGradient} px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-ink`}>
      {member.tag ?? member.role}
    </span>
    <h3 className="mt-4 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{member.name}</h3>
    <p className="mt-1 text-[15px] font-medium text-brand-amber">{member.role}</p>
    <p className="mt-4 max-w-md text-[15px] leading-7 text-white/75">{member.bio}</p>

    {member.linkedin && (
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${member.name} on LinkedIn`}
        className="mt-6 inline-flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-colors hover:border-brand-amber hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        <FaLinkedinIn aria-hidden="true" className="size-4" />
      </a>
    )}
  </article>
);

const MemberCard = ({ member, wide = false }: { member: TeamMember; wide?: boolean }) => (
  <article
    className={`group relative flex h-full overflow-hidden rounded-[24px] border border-black/[0.08] bg-white p-6 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_50px_-28px_rgba(17,13,7,0.35)] ${
      wide ? "flex-col gap-5 sm:flex-row sm:items-center sm:gap-6 sm:p-7" : "flex-col gap-5"
    }`}
  >
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-brand/0 blur-2xl transition-colors duration-500 group-hover:bg-brand/20"
    />
    <div className="flex items-start justify-between gap-4">
      <Avatar member={member} large={wide} />
      {!wide && (
        <span className="rounded-full bg-home-tint px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-ink">
          {member.tag ?? member.role}
        </span>
      )}
    </div>
    <div className="min-w-0 flex-1">
      {wide && (
        <span className="mb-2 inline-block rounded-full bg-home-tint px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-ink">
          {member.tag ?? member.role}
        </span>
      )}
      <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">{member.name}</h3>
      <p className="mt-0.5 text-sm font-medium text-brand-ink">{member.role}</p>
      <p className="mt-3 text-[15px] leading-6 text-[#5d5b54]">{member.bio}</p>
    </div>
  </article>
);

const AboutTeam = () => {
  const [lead, second, ...rest] = team;

  return (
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

        <div className="section-gap grid gap-4 lg:grid-cols-12">
          {lead && (
            <Reveal className="lg:col-span-5">
              <FeaturedCard member={lead} />
            </Reveal>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {second && (
              <Reveal className="sm:col-span-2" delay={100}>
                <MemberCard member={second} wide />
              </Reveal>
            )}
            {rest.map((member, index) => (
              <Reveal key={member.name} delay={150 + index * 80}>
                <MemberCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;
