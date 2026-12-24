import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactBanner } from "@/components/shared/contact-banner";
import { EditorialCard } from "@/components/shared/editorial-card";
import {
  getAllCityParams,
  getCities,
  getCityBySlugs,
  getJourneys,
  getStateBySlugs,
  getZoneBySlug,
  getZones,
} from "@/lib/db";
import { canonicalUrl } from "@/lib/site";

type Props = { params: Promise<{ zone: string; state: string; city: string }> };

export function generateStaticParams() {
  return getAllCityParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { zone: zoneSlug, state: stateSlug, city: citySlug } = await params;
  const city = getCityBySlugs(zoneSlug, stateSlug, citySlug);
  if (!city) return { title: "Place not found" };

  return {
    title: `${city.name}, ${city.stateName} — ${city.zoneName}`,
    description: city.description,
    alternates: { canonical: canonicalUrl(city.href) },
    openGraph: {
      title: `${city.name}, ${city.stateName} | India Travel`,
      description: city.description,
      type: "article",
      images: [{ url: city.image, alt: city.imageAlt }],
    },
  };
}

export default async function CityPage({ params }: Props) {
  const { zone: zoneSlug, state: stateSlug, city: citySlug } = await params;
  const zone = getZoneBySlug(zoneSlug);
  const state = getStateBySlugs(zoneSlug, stateSlug);
  const city = getCityBySlugs(zoneSlug, stateSlug, citySlug);
  if (!zone || !state || !city) notFound();

  const allZones = getZones({ includeStates: true });
  const relatedJourneys = getJourneys({ citySlug });
  const nearbyCities = getCities({ zoneSlug })
    .filter((c) => c.slug !== city.slug)
    .slice(0, 3);

  return (
    <>
      <SiteHeader zones={allZones} />
      <main>
        {/* City Hero */}
        <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-brand-950 text-white sm:min-h-[72vh]">
          <Image
            src={city.image}
            alt={city.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/92 via-brand-950/38 to-brand-950/15" />
          <div className="relative mx-auto w-full container px-5 pb-12 pt-20 sm:px-8 sm:pb-16 lg:px-14 lg:pb-20">
            <Breadcrumbs
              inverted
              items={[
                { label: "Home", href: "/" },
                { label: "Destinations", href: "/destinations" },
                { label: zone.name, href: zone.href },
                { label: state.name, href: state.href },
                { label: city.name },
              ]}
            />
            <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
              {state.name}, {zone.name} · {city.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(3.8rem,10vw,8.4rem)] leading-[0.88] tracking-[-0.05em]">
              {city.name}
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
              {city.description}
            </p>
          </div>
        </section>

        {/* Story & Sidebar */}
        <section className="mx-auto grid container gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24 lg:px-14">
          <article>
            <p className="mb-4 flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              <MapPin className="size-4 text-brand-600" />A closer look
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-5xl">
              A place to experience, not just see.
            </h2>
            <p className="mt-7 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {city.story}
            </p>

            <h3 className="mt-12 font-serif text-3xl text-foreground">
              A few ways to spend your time
            </h3>
            <ul className="mt-6 flex flex-col gap-4">
              {city.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 border-b border-border pb-4 text-sm leading-6 text-foreground"
                >
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <Link
              href={state.href}
              className="mt-10 inline-flex items-center gap-2 text-xs font-medium text-brand-800 transition hover:text-brand-950"
            >
              <ArrowLeft className="size-3.5" />
              Back to {state.name}
            </Link>
          </article>

          <aside className="h-fit bg-brand-950 p-7 text-white sm:p-9">
            <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
              Make it your own
            </p>
            <h3 className="mt-4 font-serif text-3xl">A good place to begin.</h3>
            <dl className="mt-7 flex flex-col gap-5 border-t border-white/15 pt-6">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-white/60">
                  Suggested stay
                </dt>
                <dd className="mt-1.5 text-sm font-medium">{city.stay}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-white/60">
                  Best season
                </dt>
                <dd className="mt-1.5 text-sm font-medium">
                  {city.bestSeason}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-white/60">
                  Best for
                </dt>
                <dd className="mt-1.5 text-sm leading-6 text-white/85">
                  {city.bestFor}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-white/60">
                  Coordinates
                </dt>
                <dd className="mt-1.5 font-mono text-xs text-white/75">
                  {city.coordinates.lat.toFixed(4)}° N,{" "}
                  {city.coordinates.lng.toFixed(4)}° E
                </dd>
              </div>
            </dl>
            <Link
              href={`/contact?destination=${encodeURIComponent(`${city.name}, ${state.name}`)}`}
              className="mt-8 inline-flex w-full items-center justify-between gap-4 rounded-full bg-accent px-5 py-4 text-xs font-medium text-brand-950 transition hover:bg-brand-200"
            >
              Plan a journey here
              <ArrowUpRight className="size-4" />
            </Link>
          </aside>
        </section>

        {/* Related Journeys */}
        {relatedJourneys.length > 0 && (
          <section className="border-t border-border bg-card px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
            <div className="mx-auto container">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                Routes including {city.name}
              </p>
              <h2 className="mb-10 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                Journeys passing through.
              </h2>
              <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
                {relatedJourneys.map((journey) => (
                  <EditorialCard
                    key={journey.slug}
                    href={`/journeys/${journey.slug}`}
                    image={journey.image}
                    imageAlt={journey.imageAlt}
                    badge={journey.tag}
                    eyebrow={journey.region}
                    meta={journey.duration}
                    title={journey.title}
                    description={journey.description}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Nearby Cities in Zone */}
        {nearbyCities.length > 0 && (
          <section className="bg-surface px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
            <div className="mx-auto container">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                Continue in {zone.name}
              </p>
              <h2 className="mb-10 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                More places nearby.
              </h2>
              <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
                {nearbyCities.map((other) => (
                  <EditorialCard
                    key={other.slug}
                    href={other.href}
                    image={other.image}
                    imageAlt={other.imageAlt}
                    badge={other.badge}
                    eyebrow={other.stateName}
                    meta={other.stay}
                    title={other.name}
                    description={other.description}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        <ContactBanner
          title="Include"
          emphasis={`${city.name} in your trip.`}
          href={`/contact?destination=${encodeURIComponent(`${city.name}, ${state.name}`)}`}
        />
      </main>
      <SiteFooter />
    </>
  );
}
