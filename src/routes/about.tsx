import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  FileText,
  Globe2,
  Layers,
  Mail,
  MapPin,
  MonitorPlay,
  Palette,
  Phone,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Reveal } from "@/components/site/Reveal";

import teamGroup from "@/assets/team.jpeg";
import mumbaiStudioImg from "@/assets/mumbai-studio.jpg";
import patnaStudioImg from "@/assets/patna-studio.jpg";
import dilipImg from "@/assets/Dilip Cofounder.jpeg";
import ankitImg from "@/assets/Creative Director.jpeg";

const COMPANY = {
  legalName: "Happy Lamb Production OPC Pvt. Ltd.",
  gstin: "27AAGCH9980B1ZC",
};

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About HappyLamb Production — Premium Creative Studio" },
      {
        name: "description",
        content:
          "A full-service production, film & branding studio in India. Built on craft, contracts, and credibility since 2022.",
      },
      { property: "og:title", content: "About HappyLamb Production" },
      {
        property: "og:description",
        content: "From strategy to screen. Discover our story, process, and the people behind the work.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

/* ───────────── DATA ───────────── */

const VALUES = [
  {
    icon: Target,
    title: "Precision",
    text: "Every frame, every word, every pixel has a reason to exist. We don't ship work we wouldn't sign our names to.",
  },
  {
    icon: Sparkles,
    title: "Informed creativity",
    text: "Intuition backed by data. We combine audience insights and cultural context to make work that moves people.",
  },
  {
    icon: Zap,
    title: "Speed & integrity",
    text: "AI tools and lean processes help us move fast. Craft standards ensure we never move careless.",
  },
];

const TIMELINE = [
  {
    year: "2022",
    title: "Founded with a vision",
    text: "Established in Mumbai with one goal: bring world-class advertising craft to mid-market Indian brands. One camera, one light kit, and an unwavering belief in quality.",
  },
  {
    year: "2023",
    title: "Performance creative lab",
    text: "Merged media planning and creative execution into a single performance team, closing the loop between data and craft.",
  },
  {
    year: "2024",
    title: "Expansion to Patna",
    text: "Opened our second studio to serve clients across Eastern India, with the same premium standards and local accessibility.",
  },
  {
    year: "2025",
    title: "AI-accelerated workflows",
    text: "AI-assisted workflows cut average review cycles by 45% and turnaround times by a third, without compromising quality.",
  },
];

const PROCESS = [
  { title: "Immerse", text: "We study the brand book, audit existing assets, and map the competitive landscape before writing a single word." },
  { title: "Strategize", text: "Data-informed creative strategy. We define the single-minded proposition and pressure-test it before ideation." },
  { title: "Pre-production", text: "Storyboards, casting, recce, permits and shot lists — all signed off before any gear leaves the shelf." },
  { title: "Execute", text: "Producer-led floor management with real-time client dashboards, executed to the exact frame plan." },
  { title: "Perfect", text: "Edit, VFX, colour grading and sound design in-house. Review on secure portals with frame-accurate annotations." },
  { title: "Launch & learn", text: "Final assets in every required format. After launch, we measure performance and feed learnings into the next brief." },
];

const CAPABILITIES = [
  { icon: Clapperboard, label: "Film commercials (TVC & digital)" },
  { icon: Camera, label: "Product & lifestyle photography" },
  { icon: Palette, label: "Brand identity & packaging design" },
  { icon: MonitorPlay, label: "Social media content production" },
  { icon: TrendingUp, label: "Performance creative & A/B testing" },
  { icon: Globe2, label: "Pan-India line production" },
  { icon: Building2, label: "Catalogue & e-commerce shoots" },
  { icon: Layers, label: "End-to-end brand strategy" },
];

const STUDIOS = [
  {
    city: "Mumbai",
    address:
      "505, 5th Floor, Bhoomi Building, Sanjay Nagar Co-Op. Society, Cama Estate, Behind Future Studio, Goregaon (E), Mumbai – 400063",
    phone: "+91 9820778491",
    email: "dilip@happylamb.co.in",
    image: mumbaiStudioImg,
    headName: "Dilip Gupta",
    headRole: "Founder & CEO",
    headImage: dilipImg,
  },
  {
    city: "Patna",
    address:
      "WorkSpace – Co-Working Space, 2nd Floor, Kanti Factory Rd, above Drug Point, near Bank of Baroda, New Colony, Mahatma Gandhi Nagar, Kankarbagh, Patna, Bihar – 800020",
    phone: "+91 6207462473",
    email: "ankit@happylamb.co.in",
    image: patnaStudioImg,
    headName: "Ankit Kumar",
    headRole: "Studio Head, Patna",
    headImage: ankitImg,
  },
];

/* ───────────── SHARED PIECES ───────────── */

function SectionHead({
  label,
  center = false,
  children,
}: {
  label: string;
  center?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <div className={`mb-4 flex items-center gap-4 ${center ? "justify-center" : ""}`}>
        <div className="h-px w-6 bg-border" />
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
        {center && <div className="h-px w-6 bg-border" />}
      </div>
      <h2 className="text-3xl font-medium tracking-tight md:text-5xl">{children}</h2>
    </div>
  );
}

const Italic = ({ children }: { children: ReactNode }) => (
  <span className="italic text-muted-foreground/60">{children}</span>
);

const IconTile = ({ icon: Icon }: { icon: typeof Target }) => (
  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border/50 bg-surface">
    <Icon className="h-5 w-5 text-foreground" strokeWidth={1.75} />
  </div>
);

/* ───────────── HERO CAROUSEL (both studios, auto every 3s + manual) ───────────── */

const SLIDE_MS = 3000;

function StudioCarousel() {
  const slides = STUDIOS.map((s) => ({ src: s.image, label: `${s.city} studio` }));
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = (i: number) => setIndex((i + slides.length) % slides.length);

  /* restarts whenever the slide changes, so a manual click gets a full 3s too */
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, paused, slides.length]);

  const arrow =
    "absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/60";

  return (
    <div
      className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/50 bg-muted/20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Our studios"
    >
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.label}
          loading={i === 0 ? "eager" : "lazy"}
          aria-hidden={i !== index}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />

      <button onClick={() => go(index - 1)} className={`${arrow} left-3`} aria-label="Previous studio">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button onClick={() => go(index + 1)} className={`${arrow} right-3`} aria-label="Next studio">
        <ChevronRight className="h-5 w-5" />
      </button>

      <span className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
        {slides[index].label}
      </span>

      <div className="absolute bottom-5 right-4 flex gap-1.5">
        {slides.map((slide, i) => (
          <button
            key={slide.label}
            onClick={() => go(i)}
            aria-label={`Show ${slide.label}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/* ───────────── PAGE ───────────── */

function About() {
  return (
    <>
      {/* ═══ 1. HERO ═══ */}
      <section className="border-b border-border/40 bg-background pb-16 pt-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="mb-5 flex items-center gap-3">
                <div className="h-px w-8 bg-border" />
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">Est. 2022</p>
              </div>

              <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1] tracking-tighter text-foreground">
                Craft, contracts <br />
                <Italic>& credibility.</Italic>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                We are a Mumbai-based company that collaborates with new and established businesses across
                industries to amplify their marketing performance.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                HappyLamb Production works with feel-good brands in food and drink, health and lifestyle,
                sports and technology, pharmaceutical and leisure — helping them tell their stories with a
                mix of creativity, technology, ideas and passion.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <StudioCarousel />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ 2. FOUNDER NOTE ═══ */}
      <section className="relative overflow-hidden bg-ink py-24 text-ink-foreground">
        <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-ink-foreground/50">
                From the founder
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={dilipImg}
                  alt="Dilip Gupta"
                  className="h-16 w-16 rounded-full border border-ink-foreground/20 object-cover"
                />
                <div>
                  <h3 className="text-xl font-medium tracking-tight">Dilip Gupta</h3>
                  <p className="text-sm text-ink-foreground/60">Founder & CEO</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-8">
              <blockquote className="text-xl font-light leading-relaxed text-ink-foreground/90 sm:text-2xl md:text-3xl">
                “Nowadays, entrepreneurs come to us with a new product idea, and we make it look better with
                stunning packaging. We design your product and give it a feeling customers relate to when they
                buy it. The age of the typical brand–consumer relationship is over.{" "}
                <em className="font-medium text-ink-foreground">
                  In its place is an audience of human beings looking for real, human-centred relationships.
                </em>{" "}
                It's no longer enough to make the sale and move on. Showing that you truly understand the human
                behind the purchase — their hopes and fears — builds a relationship that endures.”
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ 3. VALUES ═══ */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <SectionHead label="Our core">
              Principles we don't <Italic>compromise</Italic> on.
            </SectionHead>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-xl border border-border/50 bg-card p-6 transition-colors hover:bg-muted/60">
                  <IconTile icon={v.icon} />
                  <h3 className="mt-5 text-base font-medium">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 4. JOURNEY ═══ */}
      <section className="border-y border-border/30 bg-surface/50 py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <SectionHead label="Our journey">
              How we <Italic>got here.</Italic>
            </SectionHead>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-border/50 bg-card p-6 transition-colors hover:bg-muted/60">
                  <span className="inline-block rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
                    {t.year}
                  </span>
                  <h3 className="mt-4 text-base font-medium">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 5. PROCESS ═══ */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead label="Workflow">
              Six steps. <Italic>Zero surprises.</Italic>
            </SectionHead>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Every project follows this exact process. No shortcuts, no skipped stages — which is why our
              deadlines hold.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.05}>
                <div className="h-full rounded-xl border border-border/50 bg-card p-6 transition-colors hover:bg-muted/60">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-foreground text-sm font-medium text-background">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-5 text-base font-medium">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 6. CAPABILITIES ═══ */}
      <section className="border-y border-border/30 bg-surface/50 py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <SectionHead label="Services">
              Full-service <Italic>capabilities.</Italic>
            </SectionHead>
          </Reveal>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.label} delay={(i % 4) * 0.04}>
                <div className="flex h-full items-center gap-4 rounded-xl border border-border/50 bg-card p-4 transition-colors hover:bg-muted/60">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/50 bg-surface">
                    <c.icon className="h-5 w-5 text-foreground" strokeWidth={1.75} />
                  </div>
                  <span className="text-sm font-medium leading-snug text-foreground">{c.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 7. STUDIOS ═══ */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal className="mx-auto max-w-3xl">
            <SectionHead label="Our studios" center>
              Mumbai <Italic>·</Italic> Patna
            </SectionHead>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Two production hubs with pan-India crew and permissions capability. World-class craft, delivered locally.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {STUDIOS.map((studio, i) => (
              <Reveal key={studio.city} delay={i * 0.08}>
                <article className="h-full overflow-hidden rounded-2xl border border-border/50 bg-card transition-colors hover:bg-muted/40">
                  <div className="relative h-60 overflow-hidden bg-muted/20">
                    <img
                      src={studio.image}
                      alt={`${studio.city} studio`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                      {studio.city}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8">
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foreground" strokeWidth={1.75} />
                        <span className="leading-relaxed">{studio.address}</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Phone className="h-4 w-4 shrink-0 text-foreground" strokeWidth={1.75} />
                        <a
                          href={`tel:${studio.phone.replace(/\s/g, "")}`}
                          className="transition-colors hover:text-foreground"
                        >
                          {studio.phone}
                        </a>
                      </li>
                      <li className="flex items-center gap-3">
                        <Mail className="h-4 w-4 shrink-0 text-foreground" strokeWidth={1.75} />
                        <a href={`mailto:${studio.email}`} className="transition-colors hover:text-foreground">
                          {studio.email}
                        </a>
                      </li>
                    </ul>

                    <div className="mt-6 flex items-center gap-4 border-t border-border/50 pt-6">
                      <img
                        src={studio.headImage}
                        alt={studio.headName}
                        className="h-12 w-12 rounded-full border border-border/50 object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium">{studio.headName}</p>
                        <p className="text-xs text-muted-foreground">{studio.headRole}</p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* company details, shown once */}
          <Reveal delay={0.1}>
            <div className="mx-auto mt-8 flex max-w-fit flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-xl border border-border/50 bg-surface px-5 py-3 text-sm">
              <span className="flex items-center gap-2 text-foreground">
                <Building2 className="h-4 w-4" strokeWidth={1.75} />
                {COMPANY.legalName}
              </span>
              <span className="hidden h-4 w-px bg-border sm:block" />
              <span className="flex items-center gap-2 text-muted-foreground">
                <FileText className="h-4 w-4" strokeWidth={1.75} />
                GSTIN
                <span className="font-mono font-medium tracking-wider text-foreground">{COMPANY.gstin}</span>
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ 8. TEAM ═══ */}
      <section className="border-y border-border/30 bg-surface/50 py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <SectionHead label="The team">
                The people behind <br />
                <Italic>the work.</Italic>
              </SectionHead>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
                Directors, DOPs, editors, designers, producers and strategists — 35+ full-time specialists
                united by an unreasonable standard of craft.
              </p>
              <Link
                to="/team"
                className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-foreground px-8 py-3.5 text-sm font-medium tracking-wide text-background transition-colors hover:bg-foreground/90"
              >
                Meet the team <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-2xl border border-border/50 bg-muted/20">
                <img
                  src={teamGroup}
                  alt="The HappyLamb Production crew"
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="h-[380px] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ 9. CTA ═══ */}
      <section className="relative overflow-hidden bg-ink py-28 text-center text-ink-foreground">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal>
            <h2 className="text-4xl font-medium leading-tight tracking-tight md:text-6xl">
              Ready to build something <br />
              <span className="font-normal italic text-ink-foreground/40">worth watching?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-ink-foreground/60">
              Whether it's a single product shoot or a full brand launch — let's talk about what you need.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-foreground px-9 py-4 text-sm font-medium tracking-wide text-background transition-colors hover:bg-foreground/90"
              >
                Start a project <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/work"
                className="text-sm text-ink-foreground/60 transition-colors hover:text-ink-foreground"
              >
                View portfolio
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}