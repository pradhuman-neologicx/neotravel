import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="India Travel Hero"
      className="relative flex min-h-[85vh] w-full select-none items-center justify-center overflow-hidden bg-brand-950 lg:min-h-screen"
    >
      {/* Background Video wrapper with fallback poster image so it is never black */}
      <div
        className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/rajasthan-hero.png')",
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/rajasthan-hero.png"
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
        >
          <source src="/images/india-travel.mp4" type="video/mp4" />
          <source src="/images/india-travel.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Cinematic dark gradient overlay for luxury contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-950/60 via-black/25 to-brand-950/65"
      />

      {/* Centered Hero Copy — clean, no search or filter bar */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-5 pb-28 pt-32 text-center sm:px-8 lg:px-10">
        <p className="mb-5 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.26em] text-brand-200 sm:text-[11px]">
          <span aria-hidden="true" className="h-px w-8 bg-accent/80" />
          Private Journeys · Since 2005
          <span aria-hidden="true" className="h-px w-8 bg-accent/80" />
        </p>

        <h1 className="font-serif text-[clamp(3.2rem,8.4vw,6.8rem)] leading-[0.95] tracking-[-0.04em] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.35)] text-balance">
          Find your next story{" "}
          <em className="font-normal text-brand-200">across India.</em>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/85 drop-shadow-sm sm:text-base sm:leading-8">
          Unhurried, tailor-made routes crafted in Jaipur with private drivers,
          restored heritage stays, and local hosts across every corner of India.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <Link
            href="/packages"
            className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-xs font-medium tracking-wide text-brand-950 shadow-xl transition duration-200 hover:scale-[1.03] hover:bg-brand-200 sm:text-[13px]"
          >
            Explore packages
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-brand-950/30 px-7 py-3.5 text-xs font-medium tracking-wide text-white backdrop-blur-md transition duration-200 hover:border-white hover:bg-white/15 sm:text-[13px]"
          >
            Plan your journey
          </Link>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#who-we-are"
        aria-label="Scroll to explore zones"
        className="group absolute bottom-7 left-1/2 z-20 inline-flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-white/75 transition hover:text-white"
      >
        <span>Scroll</span>
        <span className="grid size-8 place-items-center rounded-full border border-white/30 bg-black/15 backdrop-blur-sm transition group-hover:border-white/70">
          <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
        </span>
      </a>
    </section>
  );
}
