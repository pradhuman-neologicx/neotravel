import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactBanner } from "@/components/shared/contact-banner";
import { EditorialCard } from "@/components/shared/editorial-card";
import {
  getAllStateParams,
  getCities,
  getJourneys,
  getStateBySlugs,
  getZoneBySlug,
  getZones,
} from "@/lib/db";
import { canonicalUrl } from "@/lib/site";

type Props = { params: Promise<{ zone: string; state: string }> };

export function generateStaticParams() {
  return getAllStateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { zone: zoneSlug, state: stateSlug } = await params;
  const state = getStateBySlugs(zoneSlug, stateSlug);
  if (!state) return { title: "State not found" };

  return {
    title: `${state.name}, ${state.zoneName} — Cities & Guide`,
    description: state.description,
    alternates: { canonical: canonicalUrl(state.href) },
    openGraph: {
      title: `${state.name} | India Travel`,
      description: state.description,
      images: [{ url: state.image, alt: state.imageAlt }],
    },
  };
}

export default async function StatePage({ params }: Props) {
  const { zone: zoneSlug, state: stateSlug } = await params;
  const zone = getZoneBySlug(zoneSlug);
  const state = getStateBySlugs(zoneSlug, stateSlug);
  if (!zone || !state) notFound();

  const allZones = getZones({ includeStates: true });
  const stateCities = getCities({ zoneSlug, stateSlug });
  const stateJourneys = getJourneys({ stateSlug });

  return (
    <>
      <SiteHeader zones={allZones} />
      <main>
        {/* State Hero */}
        <section className="relative flex min-h-[58vh] items-end overflow-hidden bg-brand-950 text-white sm:min-h-[66vh]">
          <Image
            src={state.image}
            alt={state.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/92 via-brand-950/48 to-brand-950/20" />
          <div className="relative mx-auto w-full container px-5 pb-14 pt-20 sm:px-8 sm:pb-16 lg:px-14 lg:pb-20">
            <Breadcrumbs
              inverted
              items={[
                { label: "Home", href: "/" },
                { label: "Destinations", href: "/destinations" },
                { label: zone.name, href: zone.href },
                { label: state.name },
              ]}
            />
            <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
              {zone.name} · {state.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(3.4rem,9vw,7.4rem)] leading-[0.9] tracking-[-0.045em]">
              {state.name}
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
              {state.description}
            </p>
          </div>
        </section>

        {/* Facts strip */}
        <section className="border-b border-border bg-surface px-5 py-6 sm:px-8 lg:px-14">
          <div className="mx-auto flex container flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap gap-6 sm:gap-10">
              <div className="flex items-center gap-2.5 text-xs">
                <MapPin className="size-4 text-brand-600" />
                <span className="text-muted-foreground">Capital:</span>
                <span className="font-medium text-foreground">
                  {state.capital}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <Calendar className="size-4 text-brand-600" />
                <span className="text-muted-foreground">Best season:</span>
                <span className="font-medium text-foreground">
                  {state.bestSeason}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <Clock className="size-4 text-brand-600" />
                <span className="text-muted-foreground">Ideal stay:</span>
                <span className="font-medium text-foreground">
                  {state.idealDuration}
                </span>
              </div>
            </div>
            <Link
              href={zone.href}
              className="inline-flex items-center gap-2 text-xs font-medium text-brand-800 transition hover:text-brand-950"
            >
              <ArrowLeft className="size-3.5" />
              All {zone.name} states
            </Link>
          </div>
        </section>

        {/* Story & Known For */}
        <section className="mx-auto grid container gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20 lg:px-14">
          <div>
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              The feel of {state.name}
            </p>
            <p className="max-w-2xl font-serif text-2xl leading-[1.35] text-foreground sm:text-3xl">
              {state.story}
            </p>
          </div>
          <div className="border-l border-border pl-6 sm:pl-8">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Known for
            </p>
            <ul className="flex flex-col gap-3 text-sm text-foreground">
              {state.knownFor.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cities Grid */}
        <section className="mx-auto container border-t border-border px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                Cities &amp; places
              </p>
              <h2 className="font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                Where to stay in {state.name}.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Select a city below for local highlights, suggested stays, and
              tailored experiences.
            </p>
          </div>

          <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
            {stateCities.map((city, idx) => (
              <EditorialCard
                key={city.slug}
                href={city.href}
                image={city.image}
                imageAlt={city.imageAlt}
                badge={city.badge}
                eyebrow={city.eyebrow}
                meta={city.stay}
                title={city.name}
                description={city.description}
                priority={idx < 3}
              />
            ))}
          </div>
        </section>

        {/* Related Journeys */}
        {stateJourneys.length > 0 && (
          <section className="bg-surface px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
            <div className="mx-auto container">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                Featured itineraries
              </p>
              <h2 className="mb-10 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                Journeys visiting {state.name}.
              </h2>
              <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
                {stateJourneys.map((journey) => (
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

        <ContactBanner
          title="Explore"
          emphasis={`${state.name} privately.`}
          href={`/contact?destination=${encodeURIComponent(state.name)}`}
        />
      </main>
      <SiteFooter />
    </>
  );
}
