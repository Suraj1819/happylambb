import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  Play,
  Quote,
  Route as RouteIcon,
  Target,
  Video as VideoIcon,
  Wrench,
  X,
  ChevronDown,
  ChevronUp,
  Star,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Reveal } from "@/components/site/Reveal";
import { VideoPlayer } from "@/components/site/VideoPlayer";
import { PROJECTS, type Project, getProjectFolderImages } from "@/data/site";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }): { project: Project } => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  component: ProjectPage,
  head: ({ loaderData, params }) => {
    const p = loaderData?.project;
    const title = p ? `${p.title} — HappyLamb Production` : "Case study";
    const desc = p?.objective.slice(0, 155) ?? "";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/work/${params.slug}` },
        { property: "og:image", content: p?.image || "/og-image.jpg" },
      ],
      links: [{ rel: "canonical", href: `/work/${params.slug}` }],
    };
  },
});

/* ───────────── helpers ───────────── */
type MediaItem = { src: string; type: "image" | "video"; title?: string; poster?: string };

const YT_REGEX = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;

function getYouTubeId(url: string): string | null {
  const match = url.match(YT_REGEX);
  return match && match[2].length === 11 ? match[2] : null;
}

function getYouTubeThumbnail(url: string): string {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "";
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function SectionHead({ label, line1, line2 }: { label: string; line1: string; line2: string }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-4">
        <div className="h-px w-6 bg-border" />
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
      </div>
      <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
        {line1} <span className="italic text-muted-foreground/60">{line2}</span>
      </h2>
    </div>
  );
}

/* ───────────── LIGHTBOX ───────────── */
function Lightbox({
  items,
  initialIndex,
  onClose,
}: {
  items: MediaItem[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const current = items[index];
  const ytId = current?.type === "video" ? getYouTubeId(current.src) : null;

  const prev = useCallback(() => setIndex((i) => (i === 0 ? items.length - 1 : i - 1)), [items.length]);
  const next = useCallback(() => setIndex((i) => (i === items.length - 1 ? 0 : i + 1)), [items.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, prev, next]);

  const iconBtn =
    "rounded-full bg-white/10 p-2.5 text-white/70 transition-colors hover:bg-white/20 hover:text-white";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/95"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Media viewer"
    >
      {/* top bar */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent p-4 sm:p-6">
        <div className="flex items-center gap-3 text-sm text-white/70">
          <span className="tabular-nums">
            {index + 1} / {items.length}
          </span>
          {current?.title && <span className="hidden text-white/50 sm:block">{current.title}</span>}
        </div>
        <button onClick={onClose} className={iconBtn} aria-label="Close viewer">
          <X className="h-5 w-5" />
        </button>
      </div>

      {items.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className={`${iconBtn} absolute left-3 top-1/2 z-10 -translate-y-1/2 sm:left-6`}
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className={`${iconBtn} absolute right-3 top-1/2 z-10 -translate-y-1/2 sm:right-6`}
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      {/* media */}
      <div
        className="flex max-h-[85vh] w-[92vw] max-w-6xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {current.type === "video" ? (
          ytId ? (
            <iframe
              key={current.src}
              src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
              title={current.title || "Video"}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="aspect-video w-full rounded-lg"
            />
          ) : (
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[85vh] w-full rounded-lg"
            />
          )
        ) : (
          <img
            key={current.src}
            src={current.src}
            alt={current.title || `Image ${index + 1}`}
            className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain"
          />
        )}
      </div>

      {/* dots */}
      {items.length > 1 && items.length <= 12 && (
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setIndex(i);
              }}
              aria-label={`Go to item ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-8 bg-white" : "w-1.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

/* ───────────── HERO CAROUSEL ───────────── */
function HeroCarousel({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const valid = images.filter((img) => img && img.trim() !== "");
  const multiple = valid.length > 1;

  useEffect(() => {
    if (!multiple || paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % valid.length), 4500);
    return () => clearInterval(t);
  }, [multiple, paused, valid.length]);

  if (valid.length === 0) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-border/50 bg-surface">
        <ImageIcon className="h-14 w-14 text-muted-foreground/30" />
      </div>
    );
  }

  const arrow =
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white opacity-0 transition-opacity hover:bg-black/70 group-hover:opacity-100 focus-visible:opacity-100";

  return (
    <div
      className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/50 bg-muted/20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {valid.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${title} — ${i + 1}`}
          loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {multiple && (
        <>
          <button
            onClick={() => setIndex((i) => (i === 0 ? valid.length - 1 : i - 1))}
            className={`${arrow} left-3`}
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => setIndex((i) => (i + 1) % valid.length)}
            className={`${arrow} right-3`}
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
            {valid.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ───────────── PHOTO GALLERY ───────────── */
const PAGE = 8;

function PhotoGallery({ images, onOpen }: { images: string[]; onOpen: (i: number) => void }) {
  const [limit, setLimit] = useState(PAGE);
  const total = images.length;
  const shown = images.slice(0, limit);

  const pill =
    "inline-flex items-center gap-2 rounded-full border border-border/50 bg-card px-6 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground";

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((img, i) => (
          <button
            key={img}
            onClick={() => onOpen(i)}
            className="group relative aspect-square overflow-hidden rounded-xl bg-muted/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
            aria-label={`Open photo ${i + 1}`}
          >
            <img
              src={img}
              alt={`Project photo ${i + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
              <span className="rounded-full bg-white/90 p-2.5 text-black opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {total > PAGE && (
        <div className="mt-8 flex justify-center">
          {limit < total ? (
            <button onClick={() => setLimit((l) => Math.min(l + PAGE, total))} className={pill}>
              Load more
              <span className="text-muted-foreground/60">({total - limit} left)</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          ) : (
            <button onClick={() => setLimit(PAGE)} className={pill}>
              Show less <ChevronUp className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ───────────── VIDEO GALLERY ───────────── */
function VideoGallery({ videos }: { videos: { src: string; title: string; poster?: string }[] }) {
  const [active, setActive] = useState(0);
  const current = videos[active];

  return (
    <div className="space-y-5">
      <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
        <VideoPlayer
          key={current.src}
          src={current.src}
          poster={current.poster || getYouTubeThumbnail(current.src)}
          title={current.title}
          meta="Play video"
          className="h-full w-full"
        />
      </div>

      {videos.length > 1 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {videos.map((video, i) => (
            <button
              key={video.src}
              onClick={() => setActive(i)}
              aria-label={`Play ${video.title}`}
              aria-current={i === active}
              className={`group relative aspect-video overflow-hidden rounded-xl bg-muted/20 ring-offset-2 ring-offset-background transition-shadow ${
                i === active ? "ring-2 ring-foreground" : "ring-0"
              }`}
            >
              <img
                src={video.poster || getYouTubeThumbnail(video.src)}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/50">
                <Play className="h-7 w-7 fill-white text-white" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ───────────── PAGE ───────────── */
function ProjectPage() {
  const { project } = Route.useLoaderData() as { project: Project };
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showBar, setShowBar] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current) setShowBar(heroRef.current.getBoundingClientRect().bottom < 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const galleryImages = [...(project.gallery || []), ...getProjectFolderImages(project.slug)].filter(Boolean);

  const rawVideos = project.videos || (project.video ? [{ src: project.video, title: project.title, poster: project.image }] : []);
  const videos = rawVideos.filter((v) => v.src && v.src !== "#" && v.src.trim() !== "");

  const [tab, setTab] = useState<"photos" | "videos">(galleryImages.length > 0 ? "photos" : "videos");
  const hasBoth = galleryImages.length > 0 && videos.length > 0;

  /* lightbox order: videos first, then photos */
  const mediaItems: MediaItem[] = [
    ...videos.map((v) => ({ src: v.src, type: "video" as const, title: v.title || project.title, poster: v.poster || project.image })),
    ...galleryImages.map((src) => ({ src, type: "image" as const, title: project.title })),
  ];

  const [titleMain, ...titleRest] = project.title.split("—");
  const titleAccent = titleRest.join("—").trim();

  const heroImages = galleryImages.length > 0 ? galleryImages.slice(0, 5) : [project.image];
  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 4);

  const meta = [
    { icon: Briefcase, label: "Client", value: project.client },
    { icon: Wrench, label: "Service", value: project.service },
    { icon: CalendarDays, label: "Year", value: String(project.year) },
  ];

  const detailCards = [
    { icon: Target, label: "Objective", text: project.objective },
    { icon: RouteIcon, label: "Challenge", text: project.challenge },
    { icon: Star, label: "Approach", text: project.approach },
  ];

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section ref={heroRef} className="border-b border-border/40 bg-background pb-16 pt-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Link
            to="/work"
            className="group mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowRight className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1" />
            All projects
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* text */}
            <div>
              <span className="inline-block rounded-full border border-border/60 bg-surface px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                {project.category}
              </span>

              <h1 className="mt-5 text-[clamp(2.5rem,5.5vw,4.25rem)] font-medium leading-[1] tracking-tight text-foreground">
                {titleMain.trim()}
                {titleAccent && (
                  <>
                    {" — "}
                    <span className="italic text-muted-foreground/60">{titleAccent}</span>
                  </>
                )}
              </h1>

              {/* FIX: Client/Year take their own width, Service gets the remaining space */}
              <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
                {meta.map((m) => (
                  <div key={m.label} className="flex items-center gap-3 rounded-xl border border-border/50 bg-card p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface">
                      <m.icon className="h-4 w-4 text-foreground" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs text-muted-foreground">{m.label}</dt>
                      <dd className="text-sm font-medium leading-snug text-foreground">{m.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              {project.results?.length > 0 && (
                <div
                  className="mt-8 grid gap-4 border-t border-border/50 pt-8"
                  style={{ gridTemplateColumns: `repeat(${Math.min(project.results.length, 4)}, minmax(0, 1fr))` }}
                >
                  {project.results.map((r) => (
                    <div key={r.label}>
                      <p className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">{r.value}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{r.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* media */}
            <div>
              {videos.length > 0 ? (
                <div className="aspect-video overflow-hidden rounded-2xl border border-border/50 bg-black">
                  <VideoPlayer
                    src={videos[0].src}
                    poster={videos[0].poster || getYouTubeThumbnail(videos[0].src) || project.image}
                    title={videos[0].title || project.title}
                    meta="Play film"
                    className="h-full w-full"
                  />
                </div>
              ) : (
                <HeroCarousel images={heroImages} title={project.title} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ STICKY BAR ═══ */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            className="fixed inset-x-0 top-0 z-40 border-b border-border/40 bg-background/85 px-6 py-3 backdrop-blur-md sm:px-10"
          >
            <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-[11px] font-medium text-background">
                  {initials(project.client)}
                </div>
                <span className="truncate text-sm font-medium">{project.title}</span>
              </div>
              <Link
                to="/contact"
                className="shrink-0 rounded-full bg-foreground px-5 py-2 text-xs font-medium text-background transition-colors hover:bg-foreground/90"
              >
                Enquire
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ CASE STUDY ═══ */}
      <section className="bg-surface/50 py-20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <Reveal>
            <SectionHead label="Case Study" line1="The" line2="story." />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {detailCards.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-border/50 bg-card p-6 transition-colors hover:bg-muted/60">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border/50 bg-surface">
                    <c.icon className="h-5 w-5 text-foreground" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 text-base font-medium">{c.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* client feedback */}
          {project.feedback?.quote && (
            <Reveal delay={0.1}>
              <figure className="mt-4 rounded-xl border border-border/50 bg-card p-8 md:p-10">
                <Quote className="h-7 w-7 text-muted-foreground/30" strokeWidth={1.5} />
                <blockquote className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/85 md:text-xl">
                  “{project.feedback.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background">
                    {initials(project.feedback.author)}
                  </div>
                  <div className="text-sm">
                    <p className="font-medium text-foreground">{project.feedback.author}</p>
                    <p className="italic text-muted-foreground">{project.client}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </section>

      {/* ═══ GALLERY ═══ */}
      {(galleryImages.length > 0 || videos.length > 0) && (
        <section className="border-y border-border/30 bg-background py-20">
          <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHead label="Portfolio" line1="Visual" line2="story." />

              {hasBoth && (
                <div className="inline-flex rounded-full border border-border/50 bg-surface p-1" role="tablist">
                  {(
                    [
                      { id: "photos", label: "Photos", icon: ImageIcon, count: galleryImages.length },
                      { id: "videos", label: "Videos", icon: VideoIcon, count: videos.length },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={tab === t.id}
                      onClick={() => setTab(t.id)}
                      className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                        tab === t.id ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <t.icon className="h-4 w-4" />
                      {t.label}
                      <span className="text-xs opacity-60">{t.count}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-10">
              {tab === "photos" && galleryImages.length > 0 ? (
                <PhotoGallery images={galleryImages} onOpen={(i) => setLightboxIndex(videos.length + i)} />
              ) : (
                videos.length > 0 && <VideoGallery videos={videos} />
              )}
            </div>
          </div>
        </section>
      )}

      {/* ═══ RELATED ═══ */}
      {related.length > 0 && (
        <section className="bg-surface/50 py-20">
          <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHead label="Explore More" line1="Related" line2="work." />
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-sm font-medium transition-all hover:gap-3"
              >
                View all projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {related.map((p) => {
                const folder = getProjectFolderImages(p.slug);
                const thumb = folder.length > 0 ? folder[0] : p.image;
                return (
                  <Link
                    key={p.slug}
                    to="/work/$slug"
                    params={{ slug: p.slug }}
                    className="group overflow-hidden rounded-xl border border-border/50 bg-card transition-colors hover:bg-muted/60"
                  >
                    <div className="aspect-video overflow-hidden bg-muted/20">
                      <img
                        src={thumb}
                        alt={p.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-muted-foreground">{p.client}</p>
                      <p className="mt-1 line-clamp-1 text-sm font-medium">{p.title}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ═══ CTA ═══ */}
      <section className="relative overflow-hidden bg-ink py-28 text-center text-ink-foreground">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal>
            <h2 className="text-4xl font-medium leading-tight tracking-tight md:text-6xl">
              Ready to create something <br />
              <span className="font-normal italic text-ink-foreground/40">exceptional?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-ink-foreground/60">
              Let's bring your brand story to life with our production expertise.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-foreground px-9 py-4 text-sm font-medium tracking-wide text-background transition-colors hover:bg-foreground/90"
              >
                Start a project <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="text-sm text-ink-foreground/60 transition-colors hover:text-ink-foreground"
              >
                Explore services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ LIGHTBOX ═══ */}
      <AnimatePresence>
        {lightboxIndex !== null && mediaItems.length > 0 && (
          <Lightbox items={mediaItems} initialIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
        )}
      </AnimatePresence>
    </>
  );
}