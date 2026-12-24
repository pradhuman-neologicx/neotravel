import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Compass,
  Landmark,
  MapPin,
  Moon,
  Navigation,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PackageEnquiryCard } from "@/components/packages/package-enquiry-card";
import { PackageCard } from "@/components/packages/packages-catalog";
import { ContactBanner } from "@/components/shared/contact-banner";
import { EditorialCard } from "@/components/shared/editorial-card";
import {
  getAllJourneyParams,
  getCities,
  getJourneyBySlug,
  getPackageCategories,
  getPackageCategoryBySlug,
  getRelatedJourneys,
  getZones,
} from "@/lib/db";
import { canonicalUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllJourneyParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const journey = getJourneyBySlug(slug);
  if (!journey) return { title: "Package not found" };

  return {
    title: `${journey.title} (${journey.duration})`,
    description: journey.overview,
    alternates: { canonical: canonicalUrl(`/journeys/${journey.slug}`) },
    openGraph: {
      title: `${journey.title} | India Travel`,
      description: journey.description,
      images: [{ url: journey.image, alt: journey.imageAlt }],
    },
  };
}

export default async function JourneyDetailPage({ params }: Props) {
  const { slug } = await params;
  const journey = getJourneyBySlug(slug);
  if (!journey) notFound();

  const zones = getZones({ includeStates: true });
  const category = getPackageCategoryBySlug(journey.categorySlug);
  const allCategories = getPackageCategories();
  const relatedPackages = getRelatedJourneys(journey, 3);

  const citySlugSet = new Set(journey.citySlugs);
  const relatedCities = getCities().filter((c) => citySlugSet.has(c.slug));

  const mapsQuery = encodeURIComponent(
    journey.stops
      .slice(0, 8)
      .map((s) => `${s}, India`)
      .join(" to "),
  );
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    `${journey.stops[0] ?? "Delhi"}, India`,
  )}&destination=${encodeURIComponent(
    `${journey.stops[journey.stops.length - 1] ?? "Delhi"}, India`,
  )}&waypoints=${encodeURIComponent(
    journey.stops
      .slice(1, -1)
      .slice(0, 6)
      .map((s) => `${s}, India`)
      .join("|"),
  )}&travelmode=driving`;

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        {/* Full-bleed hero */}
        <section className="relative flex min-h-[64vh] items-end overflow-hidden bg-brand-950 text-white sm:min-h-[72vh]">
          <Image
            src={journey.image}
            alt={journey.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/95 via-brand-950/50 to-brand-950/20" />
          <div className="relative mx-auto w-full container px-5 pb-14 pt-20 sm:px-8 sm:pb-16 lg:px-14 lg:pb-20">
            <Breadcrumbs
              inverted
              items={[
                { label: "Home", href: "/" },
                { label: "Packages", href: "/packages" },
                ...(category
                  ? [{ label: category.shortName, href: category.href }]
                  : []),
                { label: journey.title },
              ]}
            />
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/35 bg-brand-950/40 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md">
                {journey.tag}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
                {journey.duration} · Private &amp; tailor-made
              </span>
            </div>
            <h1 className="mt-4 max-w-4xl font-serif text-[clamp(3rem,7.8vw,6.4rem)] leading-[0.93] tracking-[-0.045em] text-balance">
              {journey.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
              {journey.overview}
            </p>
            <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-brand-200">
              <span className="font-medium uppercase tracking-[0.16em] text-accent">
                Route:
              </span>
              {journey.stops.join(" · ")}
            </p>
          </div>
        </section>

        {/* Key metrics strip */}
        <section className="border-b border-border bg-surface px-5 py-6 sm:px-8 lg:px-14">
          <div className="mx-auto grid container grid-cols-2 gap-6 sm:grid-cols-4 lg:gap-10">
            <div className="flex items-center gap-3">
              <Moon className="size-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Duration
                </p>
                <p className="text-sm font-medium text-foreground">
                  {journey.nights} Nights / {journey.daysCount} Days
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="size-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Stops covered
                </p>
                <p className="text-sm font-medium text-foreground">
                  {journey.citiesCount} Destinations
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Landmark className="size-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Highlights
                </p>
                <p className="text-sm font-medium text-foreground">
                  {journey.monuments.length} Key Sites
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="size-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Best season
                </p>
                <p className="text-sm font-medium text-foreground">
                  {journey.season}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Jump Links */}
        <div className="sticky top-[68px] z-20 border-b border-border/80 bg-background/95 px-5 backdrop-blur-md sm:px-8 lg:top-[82px] lg:px-14">
          <div className="mx-auto flex container items-center justify-between gap-4 overflow-x-auto py-3">
            <nav
              className="flex items-center gap-6 text-xs font-medium text-brand-800"
              aria-label="Page sections"
            >
              <a
                href="#itinerary"
                className="shrink-0 transition hover:text-brand-950"
              >
                Day by day
              </a>
              <a
                href="#route-stops"
                className="shrink-0 transition hover:text-brand-950"
              >
                Route &amp; stops
              </a>
              <a
                href="#monuments"
                className="shrink-0 transition hover:text-brand-950"
              >
                Monuments
              </a>
              <a
                href="#enquire"
                className="shrink-0 transition hover:text-brand-950"
              >
                Tailor &amp; quote
              </a>
            </nav>
            <div className="hidden shrink-0 items-center gap-2 text-[11px] text-muted-foreground sm:flex">
              <Compass className="size-3.5 text-brand-600" />
              Pace:{" "}
              <span className="font-medium text-foreground">
                {journey.pace}
              </span>
            </div>
          </div>
        </div>

        {/* Main Content + Sticky Sidebar */}
        <section className="mx-auto grid container gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:px-14">
          {/* LEFT: Day-by-day + Inclusions + Highlights */}
          <div className="min-w-0">
            <div id="itinerary" className="scroll-mt-36">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                Suggested daily rhythm
              </p>
              <h2 className="font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                Day by day.
              </h2>

              <ol className="mt-10 flex flex-col divide-y divide-border border-y border-border">
                {journey.itinerary.map((step) => (
                  <li
                    key={step.day}
                    className="grid gap-3 py-6 sm:grid-cols-[96px_1fr] sm:gap-6"
                  >
                    <div className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-1">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
                        Day {String(step.day).padStart(2, "0")}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                        {step.location}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl leading-tight text-foreground sm:text-[27px]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        {step.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Highlights & Inclusions Split */}
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <div className="border border-border bg-card p-6 sm:p-7">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-brand-600">
                  Signature moments
                </p>
                <ul className="mt-5 flex flex-col gap-3.5 text-sm leading-6 text-foreground">
                  {journey.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-border bg-surface p-6 sm:p-7">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-brand-600">
                  Typically included
                </p>
                <ul className="mt-5 flex flex-col gap-3.5 text-sm leading-6 text-foreground">
                  {journey.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="mt-1 size-4 shrink-0 text-brand-600" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Monuments Tag Grid */}
            <div
              id="monuments"
              className="mt-14 scroll-mt-36 border-t border-border pt-12"
            >
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                Landmarks &amp; experiences
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.025em] sm:text-4xl">
                Monuments &amp; places featured.
              </h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {journey.monuments.map((monument) => (
                  <span
                    key={monument}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-brand-950"
                  >
                    <Landmark className="size-3.5 text-brand-600" />
                    {monument}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-36 lg:self-start">
            {/* Editorial Route Spine */}
            <div
              id="route-stops"
              className="scroll-mt-36 border border-border bg-card p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-brand-600">
                  Route overview
                </p>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {journey.stops.length} stops
                </span>
              </div>

              <ol className="relative mt-5 flex flex-col gap-3 border-l border-brand-200 pl-5">
                {journey.stops.map((stop, index) => (
                  <li
                    key={`${stop}-${index}`}
                    className="relative flex items-center justify-between gap-2 text-xs text-foreground sm:text-[13px]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] grid size-2.5 place-items-center rounded-full border border-brand-600 bg-background"
                    />
                    <span className="font-medium">{stop}</span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ol>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={mapsQuery}
                className="mt-6 inline-flex w-full items-center justify-between rounded-full border border-border px-4 py-2.5 text-xs font-medium text-brand-950 transition hover:border-brand-950 hover:bg-brand-950 hover:text-brand-50"
              >
                <span className="inline-flex items-center gap-2">
                  <Navigation className="size-3.5" />
                  Open route in Google Maps
                </span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            {/* Compact Enquiry Form + WhatsApp */}
            <PackageEnquiryCard
              packageTitle={journey.title}
              duration={journey.duration}
            />

            {/* Browse Other Collections */}
            <div className="border border-border bg-card p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Explore other collections
              </p>
              <ul className="mt-4 flex flex-col divide-y divide-border/70">
                {allCategories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={cat.href}
                      className="flex items-center justify-between py-2.5 text-xs font-medium text-brand-800 transition hover:text-brand-950"
                    >
                      <span>{cat.shortName}</span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {cat.customOnly ? "Custom" : cat.packageCount}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        {/* Related Packages Rail */}
        {relatedPackages.length > 0 && (
          <section className="border-t border-border bg-surface px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
            <div className="mx-auto container">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                    Continue exploring
                  </p>
                  <h2 className="font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                    More packages you might like.
                  </h2>
                </div>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 border-b border-brand-950/30 pb-2 text-xs font-medium text-brand-950 transition hover:border-brand-600 hover:text-brand-600"
                >
                  View all 33 packages
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {relatedPackages.map((pkg) => (
                  <PackageCard key={pkg.slug} journey={pkg} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Cities */}
        {relatedCities.length > 0 && (
          <section className="mx-auto container px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              On this route
            </p>
            <h2 className="mb-10 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
              Cities you&apos;ll visit.
            </h2>
            <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
              {relatedCities.slice(0, 6).map((city) => (
                <EditorialCard
                  key={city.slug}
                  href={city.href}
                  image={city.image}
                  imageAlt={city.imageAlt}
                  badge={city.badge}
                  eyebrow={city.stateName}
                  meta={city.stay}
                  title={city.name}
                  description={city.description}
                />
              ))}
            </div>
          </section>
        )}

        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  );
}
