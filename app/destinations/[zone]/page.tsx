import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactBanner } from "@/components/shared/contact-banner";
import { EditorialCard } from "@/components/shared/editorial-card";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  getAllZoneParams,
  getJourneys,
  getStates,
  getZoneBySlug,
  getZones,
} from "@/lib/db";
import { canonicalUrl } from "@/lib/site";

type Props = { params: Promise<{ zone: string }> };

export function generateStaticParams() {
  return getAllZoneParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { zone: zoneSlug } = await params;
  const zone = getZoneBySlug(zoneSlug);
  if (!zone) return { title: "Zone not found" };

  return {
    title: `${zone.name} — States & Places`,
    description: zone.description,
    alternates: { canonical: canonicalUrl(zone.href) },
    openGraph: {
      title: `${zone.name} | India Travel`,
      description: zone.tagline,
      images: [{ url: zone.heroImage, alt: zone.heroImageAlt }],
    },
  };
}

export default async function ZonePage({ params }: Props) {
  const { zone: zoneSlug } = await params;
  const zone = getZoneBySlug(zoneSlug);
  if (!zone) notFound();

  const allZones = getZones({ includeStates: true });
  const zoneStates = getStates(zoneSlug);
  const zoneJourneys = getJourneys({ zoneSlug });

  return (
    <>
      <SiteHeader zones={allZones} />
      <main>
        {/* Zone Hero */}
        <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-brand-950 text-white sm:min-h-[68vh]">
          <Image
            src={zone.heroImage}
            alt={zone.heroImageAlt}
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
                { label: zone.name },
              ]}
            />
            <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
              {zone.eyebrow} · {zone.stateCount} states · {zone.cityCount}{" "}
              places
            </p>
            <h1 className="mt-3 max-w-4xl font-serif text-[clamp(3.4rem,9vw,7.4rem)] leading-[0.9] tracking-[-0.045em]">
              {zone.name}
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
              {zone.description}
            </p>
          </div>
        </section>

        {/* Zone Quick Switcher & Metadata Bar */}
        <section className="border-b border-border bg-surface px-5 py-6 sm:px-8 lg:px-14">
          <div className="mx-auto flex container flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap gap-6 sm:gap-10">
              <div className="flex items-center gap-2.5 text-xs">
                <Calendar className="size-4 text-brand-600" />
                <span className="text-muted-foreground">Best season:</span>
                <span className="font-medium text-foreground">
                  {zone.bestSeason}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <Clock className="size-4 text-brand-600" />
                <span className="text-muted-foreground">Ideal stay:</span>
                <span className="font-medium text-foreground">
                  {zone.idealDuration}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {allZones.map((z) => (
                <Link
                  key={z.slug}
                  href={z.href}
                  className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition ${
                    z.slug === zone.slug
                      ? "border-brand-950 bg-brand-950 text-brand-50"
                      : "border-border text-brand-800 hover:border-brand-600 hover:text-brand-950"
                  }`}
                >
                  {z.shortName}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* States in Zone */}
        <section className="mx-auto container px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
          <SectionHeading
            eyebrow={`States in ${zone.name}`}
            title={
              <>
                Choose a state to{" "}
                <em className="font-normal text-brand-600">step deeper.</em>
              </>
            }
            description={zone.tagline}
          />

          <div className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
            {zoneStates.map((state, idx) => (
              <EditorialCard
                key={state.slug}
                href={state.href}
                image={state.image}
                imageAlt={state.imageAlt}
                badge={state.badge}
                eyebrow={state.eyebrow}
                meta={`${state.cityCount} ${state.cityCount === 1 ? "city" : "cities"}`}
                title={state.name}
                description={state.description}
                priority={idx < 3}
              />
            ))}
          </div>
        </section>

        {/* Zone Highlights */}
        <section className="border-y border-border bg-card px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
          <div className="mx-auto grid container gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                Signature moments
              </p>
              <h2 className="font-serif text-4xl leading-tight tracking-[-0.03em]">
                Why travel through {zone.name}.
              </h2>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2">
              {zone.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 border-t border-border pt-4 text-sm leading-6 text-foreground"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Journeys in Zone */}
        {zoneJourneys.length > 0 && (
          <section className="bg-surface px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
            <div className="mx-auto container">
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                    Sample routes
                  </p>
                  <h2 className="font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                    Journeys across {zone.name}.
                  </h2>
                </div>
                <Link
                  href="/journeys"
                  className="inline-flex items-center gap-2 text-xs font-medium text-brand-950 transition hover:text-brand-600"
                >
                  All journeys
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
              <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
                {zoneJourneys.map((journey) => (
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
          title={`Plan your`}
          emphasis={`${zone.name} route.`}
          href={`/contact?destination=${encodeURIComponent(zone.name)}`}
        />
      </main>
      <SiteFooter />
    </>
  );
}
