import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clapperboard,
  Lightbulb,
  MapPin,
  MonitorPlay,
  Quote,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { INDUSTRIES, PROJECTS, TESTIMONIALS, getProjectFolderImages } from "@/data/site";

/* ─── brand logos ─── */
import aureaLogo from "@/assets/brands/hello.png";
import cofsilsLogo from "@/assets/brands/cofsils.png";
import skywayLogo from "@/assets/brands/skyway.jpg";
import promptLogo from "@/assets/brands/prompt.jpg";
import tataHitachi from "@/assets/brands/TataHitachii.jpeg";
import hailstone from "@/assets/brands/Hailstone.jpeg";
import godrejLogo from "@/assets/brands/godrej.png";
import jcbLogo from "@/assets/brands/Jcb.jpeg";
import icici from "@/assets/brands/icici.jpg";
import bajaj from "@/assets/brands/bajaj.png";
import tatamotors from "@/assets/brands/tatamotors.jpg";
import upstox from "@/assets/brands/upstox.jpeg";

export const Route = createFileRoute("/clients")({
  component: Clients,
  head: () => ({
    meta: [
      { title: "Clients & Industries — HappyLamb Production" },
      {
        name: "description",
        content:
          "Trusted by leading brands across India. Commercials, corporate films, product shoots and digital campaigns.",
      },
    ],
    links: [{ rel: "canonical", href: "/clients" }],
  }),
});

const BRANDS = [
  { name: "Godrej", logo: godrejLogo },
  { name: "JCB", logo: jcbLogo },
  { name: "Tata Motors", logo: tatamotors },
  { name: "Tata Hitachi", logo: tataHitachi },
  { name: "ICICI", logo: icici },
  { name: "Bajaj", logo: bajaj },
  { name: "Upstox", logo: upstox },
  { name: "Hailstone", logo: hailstone },
  { name: "Cofsils", logo: cofsilsLogo },
  { name: "Aurea", logo: aureaLogo },
  { name: "Prompt", logo: promptLogo },
  { name: "Skyway", logo: skywayLogo },
];

/* Six distinct reasons (services like films/photography live on the Services page) */
const WHY_US = [
  { icon: Lightbulb, title: "Strategy & Creative", copy: "Ideas shaped into campaigns that build brand value and audience engagement." },
  { icon: Clapperboard, title: "End-to-End Production", copy: "Concept, shoot, edit and delivery managed by one accountable team." },
  { icon: MapPin, title: "Pan-India Execution", copy: "Crew, equipment and logistics ready in every major city." },
  { icon: ShieldCheck, title: "Permits & Approvals", copy: "Government shooting permissions handled, so shoots run without delays." },
  { icon: MonitorPlay, title: "Multi-platform Content", copy: "TV, OTT, vertical and paid-ready assets from a single shoot." },
  { icon: TrendingUp, title: "Digital Marketing", copy: "Social and paid campaigns built around measurable growth." },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function SectionHead({
  label,
  line1,
  line2,
  center = false,
}: {
  label: string;
  line1: string;
  line2?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <div className={`mb-4 flex items-center gap-4 ${center ? "justify-center" : ""}`}>
        <div className="h-px w-6 bg-border" />
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
        {center && <div className="h-px w-6 bg-border" />}
      </div>
      <h2 className="text-4xl font-medium tracking-tight md:text-5xl">
        {line1}
        {line2 && (
          <>
            <br />
            <span className="italic text-muted-foreground/60">{line2}</span>
          </>
        )}
      </h2>
    </div>
  );
}

function Clients() {
  return (
    <>
      {/* ─── 1. HERO + KEY NUMBERS ─── */}
      <section className="border-b border-border/40 bg-background pb-16 pt-32">
        <div className="mx-auto max-w-[1400px] px-6 text-center sm:px-10">
          <Reveal>
            <div className="mb-6 flex items-center justify-center gap-3">
              <div className="h-px w-8 bg-border/60" />
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">Clients</p>
              <div className="h-px w-8 bg-border/60" />
            </div>

            <h1 className="mx-auto max-w-4xl text-[clamp(3rem,7.5vw,5.5rem)] font-medium leading-[0.95] tracking-tighter text-foreground">
              Brands that <br />
              <span className="italic text-muted-foreground/60">trust us.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We collaborate with ambitious brands across industries, delivering creative solutions that elevate their presence and create lasting impact.
            </p>
          </Reveal>

          <Reveal
            delay={0.1}
            className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-8 border-t border-border/60 pt-10 sm:grid-cols-4"
          >
            <Counter to={100} suffix="+" label="Campaigns Delivered" />
            <Counter to={50} suffix="+" label="Brands Served" />
            <Counter to={95} suffix="%" label="Repeat Clients" />
            <Counter to={5} suffix="+" label="Years Experience" />
          </Reveal>
        </div>
      </section>

      {/* ─── 2. TRUSTED BY (single logo marquee) ─── */}
      <section className="overflow-hidden bg-surface/50 py-16">
        <p className="mb-10 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by leading brands
        </p>

        <div className="relative [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-[marquee_50s_linear_infinite] motion-reduce:animate-none">
            {[...BRANDS, ...BRANDS].map((brand, i) => (
              <div
                key={`${brand.name}-${i}`}
                className="mr-6 flex h-24 w-48 shrink-0 items-center justify-center rounded-xl border border-border/50 bg-white px-6"
                aria-hidden={i >= BRANDS.length}
              >
                <img
                  src={brand.logo}
                  alt={i < BRANDS.length ? brand.name : ""}
                  loading="lazy"
                  className="max-h-14 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ─── 3. SUCCESS STORIES ─── */}
      <section className="border-y border-border/30 bg-background py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead label="Success Stories" line1="Results" line2="you can trust." />
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-300 hover:gap-4"
            >
              View all work <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.slice(0, 3).map((p, i) => {
              const folderImages = getProjectFolderImages(p.slug);
              const thumbnailSrc = folderImages.length > 0 ? folderImages[0] : p.image;
              const result = p.results?.[0];

              return (
                <Reveal key={p.slug} delay={i * 0.04}>
                  <Link to="/work/$slug" params={{ slug: p.slug }} className="group block h-full">
                    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-card transition-colors hover:bg-muted/60">
                      <div className="relative aspect-[4/3] overflow-hidden bg-muted/20">
                        <img
                          src={thumbnailSrc}
                          alt={p.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                          {p.category}
                        </p>
                        <h3 className="mt-2 text-lg font-medium tracking-tight text-foreground">{p.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{p.client}</p>

                        {result && (
                          <p className="mt-4 text-sm text-muted-foreground">
                            <span className="text-base font-medium text-foreground">{result.value}</span>{" "}
                            {result.label.toLowerCase()}
                          </p>
                        )}

                        <div className="mt-auto flex items-center justify-between border-t border-border/40 pt-4 text-sm font-medium text-foreground">
                          <span>View project</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </article>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 4. INDUSTRIES ─── */}
      <section className="bg-surface/50 py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <SectionHead label="Industries" line1={`${INDUSTRIES.length} categories,`} line2="one standard." />
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={`${ind}-${i}`} delay={(i % 4) * 0.04}>
                <div className="rounded-xl border border-border/50 bg-card px-5 py-4 text-center text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground">
                  {ind}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. WHY US ─── */}
      <section className="border-y border-border/30 bg-background py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <SectionHead label="Why Us" line1="Why brands" line2="choose us." />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 0.05}>
                <div className="h-full rounded-xl border border-border/50 bg-card p-6 transition-colors hover:bg-muted/60">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border/50 bg-surface">
                    <item.icon className="h-5 w-5 text-foreground" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 text-base font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. TESTIMONIALS ─── */}
      <section className="bg-surface/50 py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <SectionHead label="Testimonials" line1="In their" line2="words." center />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={`${t.author}-${i}`} delay={i * 0.05}>
                <blockquote className="flex h-full flex-col rounded-xl border border-border/50 bg-card p-7">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-foreground text-foreground" />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-muted-foreground/30" strokeWidth={1.5} />
                  </div>
                  <p className="flex-1 text-base leading-relaxed text-foreground/80">“{t.quote}”</p>
                  <footer className="mt-6 flex items-center gap-3 border-t border-border/40 pt-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background">
                      {initials(t.author)}
                    </div>
                    <div className="text-sm">
                      <p className="font-medium text-foreground">{t.author}</p>
                      <p className="italic text-muted-foreground">{t.role}</p>
                    </div>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. CTA ─── */}
      <section className="relative overflow-hidden bg-ink py-28 text-center text-ink-foreground">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal>
            <h2 className="text-4xl font-medium leading-tight tracking-tight md:text-6xl">
              Ready to build something <br />
              <span className="font-normal italic text-ink-foreground/40">worth watching?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-ink-foreground/60">
              Tell us about your project and we'll map the right production approach.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-foreground px-9 py-4 text-sm font-medium tracking-wide text-background transition-colors hover:bg-foreground/90"
              >
                Start a Project <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/work"
                className="text-sm text-ink-foreground/60 transition-colors hover:text-ink-foreground"
              >
                View our work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}