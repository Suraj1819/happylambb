import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { INTERNS, TEAM } from "@/data/site";

import teamGroup from "@/assets/team.jpeg";
import cofounderPhoto from "@/assets/Dilip Cofounder.jpeg";
import executiveDirectorPhoto from "@/assets/Executive Director.jpeg";
import creativeDirectorPhoto from "@/assets/Creative Director.jpeg";
import directorPhoto from "@/assets/Director.jpeg";
import headEditorPhoto from "@/assets/Head Editor.jpeg";
import socialMediaPhoto from "@/assets/Social Media.jpeg";
import assistantPhoto from "@/assets/Assistant.jpeg";
import ExecutiveProducerPhoto from "@/assets/Executive Producer.jpeg";

import editorInternPhoto from "@/assets/interns/Editor.jpeg";
import clientRelationsInternPhoto from "@/assets/interns/Client Relation Associate.jpeg";
import creativeMediaInternPhoto from "@/assets/interns/Creative Media Associate.jpeg";

const PAGE_TITLE = "Our Team | HappyLamb Production";
const PAGE_DESCRIPTION =
  "Meet the directors, cinematographers, producers, strategists and post-production artists behind HappyLamb Production’s advertising and film work.";

export const Route = createFileRoute("/team/")({
  component: Team,
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: "/team" },
    ],
    links: [{ rel: "canonical", href: "/team" }],
  }),
});

const TEAM_PHOTOS = [
  cofounderPhoto,
  executiveDirectorPhoto,
  creativeDirectorPhoto,
  directorPhoto,
  headEditorPhoto,
  socialMediaPhoto,
  assistantPhoto,
  ExecutiveProducerPhoto,
];

const INTERN_PHOTOS = [
  editorInternPhoto,
  clientRelationsInternPhoto,
  creativeMediaInternPhoto,
];

const FOUNDER_ROLE = "Founder & CEO";
const PATNA_BRANCH_HEAD_ROLE = "Creative Director - Patna Branch (HEAD)";

const CONTAINER = "mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12";
const SECTION_TITLE =
  "text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl";

type TeamMember = (typeof TEAM)[number];
type Intern = (typeof INTERNS)[number];

type Profile = {
  name: string;
  role: string;
  bio: string;
};

type SocialLinks = {
  linkedin?: string | null;
  instagram?: string | null;
  youtube?: string | null;
};

function getTeamSocials(member: TeamMember): SocialLinks | undefined {
  if (member.role === PATNA_BRANCH_HEAD_ROLE) {
    return {
      linkedin: member.linkedin,
      instagram: member.instagram,
      youtube: member.youtube,
    };
  }

  if (member.role === FOUNDER_ROLE) {
    return {
      linkedin: member.linkedin,
      instagram: member.instagram,
    };
  }
}

function ProfileLinks({
  name,
  links,
}: {
  name: string;
  links: SocialLinks;
}) {
  const platforms = [
    { name: "LinkedIn", href: links.linkedin, Icon: Linkedin },
    { name: "Instagram", href: links.instagram, Icon: Instagram },
    { name: "YouTube", href: links.youtube, Icon: Youtube },
  ].filter(({ href }) => href?.trim() && href.trim() !== "#");

  if (platforms.length === 0) return null;

  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {platforms.map(({ name: platform, href, Icon }) => (
        <li key={platform}>
          <a
            href={href ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on ${platform}`}
            className="grid h-11 w-11 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            <Icon aria-hidden="true" className="h-[17px] w-[17px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function ProfileCard({
  profile,
  photo,
  socials,
  featured = false,
  internshipDetails,
}: {
  profile: Profile;
  photo?: string;
  socials?: SocialLinks;
  featured?: boolean;
  internshipDetails?: string;
}) {
  return (
    <article
      className={`group h-full overflow-hidden rounded-2xl border border-border/60 bg-background ${
        featured
          ? "grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
          : "flex flex-col"
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden ${
          featured
            ? "m-3 mb-0 grid min-w-0 place-items-center rounded-2xl bg-muted/40 p-2 sm:m-4 sm:mb-0 sm:p-3 md:mb-4 md:mr-0"
            : "aspect-[4/5] bg-muted"
        }`}
      >
        {photo ? (
          <img
            src={photo}
            alt={profile.name}
            loading="lazy"
            decoding="async"
            className={
              featured
                ? "block h-auto w-auto max-h-[540px] max-w-full rounded-xl object-contain"
                : "absolute inset-0 h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]"
            }
          />
        ) : (
          <div
            aria-hidden="true"
            className="grid h-full min-h-[inherit] place-items-center text-5xl font-medium tracking-tight text-muted-foreground"
          >
            {profile.name
              .trim()
              .split(/\s+/)
              .slice(0, 2)
              .map((part) => part.charAt(0))
              .join("")}
          </div>
        )}
      </div>

      {/* Content */}
      <div
        className={`flex min-w-0 flex-1 flex-col ${
          featured ? "justify-center p-6 sm:p-10 lg:p-14" : "p-6"
        }`}
      >
        <h3
          className={`font-medium leading-tight tracking-tight ${
            featured ? "text-4xl sm:text-5xl" : "text-2xl"
          }`}
        >
          {profile.name}
        </h3>

        <p
          className={`mt-3 font-semibold leading-relaxed text-foreground [overflow-wrap:anywhere] ${
            featured ? "text-sm sm:text-base" : "text-sm"
          }`}
        >
          <span className="underline decoration-dotted decoration-muted-foreground/70 underline-offset-[5px]">
            {profile.role}
          </span>
        </p>

        <p
          className={`mt-4 max-w-prose leading-relaxed text-muted-foreground ${
            featured ? "text-base sm:text-lg" : "text-sm"
          }`}
        >
          {profile.bio}
        </p>

        {socials && <ProfileLinks name={profile.name} links={socials} />}

        {internshipDetails && (
          <div className="mt-auto pt-5">
            <p className="border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground">
              {internshipDetails}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

function getInternshipDetails(intern: Intern) {
  return [intern.duration, intern.mentor && `Mentored by ${intern.mentor}`]
    .filter(Boolean)
    .join(" · ");
}

function Team() {
  const profiles = TEAM.map((member, index) => ({
    member,
    photo: TEAM_PHOTOS[index],
  }));

  const dilip = profiles.find(({ member }) =>
    /\b(?:dilip|dileep|dikip)\b/i.test(member.name),
  ) ?? profiles.find(({ member }) => member.role === FOUNDER_ROLE);

  const kapil = profiles.find(({ member }) =>
    /\bkapil\s+rawat\b/i.test(member.name),
  );

  const ankit = profiles.find(({ member }) =>
    /\bankit\b/i.test(member.name) && member.role === PATNA_BRANCH_HEAD_ROLE,
  );

  const featuredProfiles = [dilip, kapil, ankit].filter(
    (profile): profile is (typeof profiles)[number] => profile !== undefined,
  );
  const crew = profiles
    .filter((profile) => !featuredProfiles.includes(profile))
    .sort((a, b) => (a.member.rank ?? 99) - (b.member.rank ?? 99));

  const saurabh = crew.find(({ member }) => member.name === "Saurabh Singh Chauhan");
  const ankitDirector = crew.find(({ member }) =>
    member.name === "Ankit Kumar" && member.role === "Director",
  );
  if (saurabh && ankitDirector) {
    crew.splice(crew.indexOf(saurabh), 1);
    crew.splice(crew.indexOf(ankitDirector), 0, saurabh);
  }

  return (
    <div className="bg-background text-foreground">
      {/* Hero + Group Photo */}
      <section
        aria-labelledby="team-title"
        className="border-b border-border/60 pb-10 pt-24 sm:pb-14 sm:pt-32"
      >
        <div className={CONTAINER}>
          <Reveal>
            <div className="mb-8 grid items-end gap-5 sm:mb-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Our team
                </p>
                <h1
                  id="team-title"
                  className="text-[clamp(2.75rem,7vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.06em]"
                >
                  The crew behind
                  <span className="block italic text-muted-foreground">
                    every frame.
                  </span>
                </h1>
              </div>

              <p className="max-w-sm text-base leading-relaxed text-muted-foreground lg:pb-1">
                Meet the people who write, shoot, edit and deliver HappyLamb
                Production’s films and campaigns.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <figure>
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-muted">
                <img
                  src={teamGroup}
                  alt="The HappyLamb Production crew together in the studio"
                  width={1920}
                  height={912}
                  fetchPriority="high"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Studio 04, Mumbai · The crew between shoot days
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Core Team */}
      <section aria-labelledby="core-team-title" className="py-16 sm:py-24">
        <div className={CONTAINER}>
          <Reveal className="mb-8 sm:mb-10">
            <h2 id="core-team-title" className={SECTION_TITLE}>
              Core team
            </h2>
          </Reveal>

          {featuredProfiles.length > 0 && (
            <div className="mb-8 grid gap-6 lg:mb-12 lg:gap-8">
              {featuredProfiles.map(({ member, photo }) => (
                <Reveal key={member.name}>
                  <ProfileCard
                    profile={member}
                    photo={photo}
                    socials={getTeamSocials(member)}
                    featured
                  />
                </Reveal>
              ))}
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {crew.map(({ member, photo }, index) => (
              <Reveal
                key={member.name}
                delay={(index % 3) * 0.06}
                className="h-full"
              >
                <ProfileCard
                  profile={member}
                  photo={photo}
                  socials={getTeamSocials(member)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Program */}
      <section
        aria-labelledby="internship-title"
        className="border-y border-border/60 bg-muted/30 py-16 sm:py-24"
      >
        <div className={CONTAINER}>
          <Reveal className="mb-8 max-w-2xl sm:mb-10">
            <h2 id="internship-title" className={SECTION_TITLE}>
              Internship program
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Meet the interns developing their craft alongside our production
              team.
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {INTERNS.map((intern, index) => (
              <Reveal
                key={intern.name}
                delay={(index % 3) * 0.06}
                className="h-full"
              >
                <ProfileCard
                  profile={intern}
                  photo={INTERN_PHOTOS[index]}
                  socials={{ linkedin: intern.linkedin }}
                  internshipDetails={getInternshipDetails(intern)}
                />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 sm:mt-12">
            <div className="flex flex-col items-start gap-4 rounded-2xl border border-border/60 bg-background p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <p className="text-lg font-medium tracking-tight">
                Interested in interning with us?
              </p>

              <a
                href="/careers"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                View careers
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Culture */}
      <section aria-labelledby="culture-title" className="py-16 sm:py-24">
        <div className={`${CONTAINER} grid gap-6 lg:grid-cols-2 lg:gap-16`}>
          <Reveal>
            <h2 id="culture-title" className={`${SECTION_TITLE} max-w-md`}>
              How we work together.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="max-w-prose space-y-4">
            <p className="text-lg leading-relaxed text-foreground">
              We work in small teams, with one producer responsible for each
              project from start to finish. Clients work directly with the people
              making the film.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Our AI-assisted post-production tools handle repetitive work like
              logging footage, giving our editors more time to focus on the cut.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}