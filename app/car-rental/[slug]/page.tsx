import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Fuel,
  MapPin,
  Minus,
  ShieldCheck,
  Snowflake,
  Users,
} from 'lucide-react'
import { CarCard } from '@/components/car-rental/car-rental-catalog'
import { CarRentalEnquiryCard } from '@/components/car-rental/car-rental-enquiry-card'
import { Breadcrumbs } from '@/components/layout/breadcrumbs'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { ContactBanner } from '@/components/shared/contact-banner'
import {
  getAllCarRentalParams,
  getCarRentalBySlug,
  getCarRentals,
  getRelatedCarRentals,
  getZones,
} from '@/lib/db'
import { canonicalUrl, SITE } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getAllCarRentalParams()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const car = getCarRentalBySlug(slug)
  if (!car) return { title: 'Vehicle not found' }

  return {
    title: `${car.name} (${car.modelHint}) — Chauffeur Hire`,
    description: car.overview,
    alternates: { canonical: canonicalUrl(`/car-rental/${car.slug}`) },
    openGraph: {
      title: `${car.name} | ${SITE.name}`,
      description: car.tagline,
      images: [{ url: car.image, alt: car.imageAlt }],
    },
  }
}

export default async function CarRentalDetailPage({ params }: Props) {
  const { slug } = await params
  const car = getCarRentalBySlug(slug)
  if (!car) notFound()

  const zones = getZones({ includeStates: true })
  const allCars = getCarRentals()
  const relatedCars = getRelatedCarRentals(car, 3)

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        {/* Full-bleed vehicle hero */}
        <section className="relative flex min-h-[58vh] items-end overflow-hidden bg-brand-950 text-white sm:min-h-[66vh]">
          <Image
            src={car.image}
            alt={car.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/95 via-brand-950/50 to-brand-950/20" />

          <div className="relative mx-auto w-full container px-5 pb-14 pt-20 sm:px-8 sm:pb-16 lg:px-14">
            <Breadcrumbs
              inverted
              items={[
                { label: 'Home', href: '/' },
                { label: 'Car Rental', href: '/car-rental' },
                { label: car.name },
              ]}
            />
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/35 bg-brand-950/45 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md">
                {car.badge}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {car.category} · {car.modelHint}
              </span>
            </div>
            <h1 className="mt-4 max-w-4xl font-serif text-[clamp(3rem,7.6vw,6.2rem)] leading-[0.94] tracking-[-0.045em] text-balance">
              {car.name}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
              {car.tagline}
            </p>
          </div>
        </section>

        {/* Key Specs Strip */}
        <section className="border-b border-border bg-surface px-5 py-6 sm:px-8 lg:px-14">
          <div className="mx-auto grid container grid-cols-2 gap-6 sm:grid-cols-4 lg:gap-10">
            <div className="flex items-center gap-3">
              <Users className="size-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Capacity
                </p>
                <p className="text-sm font-medium text-foreground">{car.passengers}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Briefcase className="size-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Luggage
                </p>
                <p className="text-sm font-medium text-foreground">{car.luggage}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Snowflake className="size-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Climate
                </p>
                <p className="text-sm font-medium text-foreground">{car.ac}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Fuel className="size-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Powertrain
                </p>
                <p className="text-sm font-medium text-foreground">{car.fuelType}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content + Requirement Form Sidebar */}
        <section className="mx-auto grid container gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-14">
          <div className="min-w-0">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
              On the road
            </p>
            <h2 className="font-serif text-4xl tracking-[-0.03em] text-foreground sm:text-5xl">
              Built for calm miles.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {car.overview}
            </p>

            {/* Comfort Highlights */}
            <div className="mt-10 border border-border bg-card p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-brand-600">
                <ShieldCheck className="size-4" />
                Cabin &amp; chauffeur highlights
              </div>
              <ul className="mt-5 grid gap-3.5 text-sm leading-6 text-foreground sm:grid-cols-2">
                {car.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Included vs Not Included */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="border border-border bg-surface p-6 sm:p-7">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-brand-600">
                  Included in quotes
                </p>
                <ul className="mt-4 flex flex-col gap-3 text-sm leading-6 text-foreground">
                  {car.included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-1 size-4 shrink-0 text-brand-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-border bg-card p-6 sm:p-7">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Not included
                </p>
                <ul className="mt-4 flex flex-col gap-3 text-sm leading-6 text-muted-foreground">
                  {car.notIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Minus className="mt-1 size-4 shrink-0 opacity-60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Ideal Routes */}
            <div className="mt-12 border-t border-border pt-10">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                Best suited for
              </p>
              <h3 className="font-serif text-3xl tracking-[-0.025em] text-foreground sm:text-4xl">
                Popular routes in this vehicle.
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {car.idealRoutes.map((route) => (
                  <div
                    key={route}
                    className="flex items-center gap-3 border border-border bg-card px-4 py-3.5 text-xs font-medium text-brand-950 sm:text-sm"
                  >
                    <MapPin className="size-4 shrink-0 text-brand-600" />
                    <span>{route}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Requirement Form Sidebar */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <CarRentalEnquiryCard
              vehicleName={car.name}
              modelHint={car.modelHint}
            />

            <div className="border border-border bg-card p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Switch vehicle class
              </p>
              <ul className="mt-4 flex flex-col divide-y divide-border/70">
                {allCars.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/car-rental/${item.slug}`}
                      className={`flex items-center justify-between py-2.5 text-xs transition ${
                        item.slug === car.slug
                          ? 'font-semibold text-brand-600'
                          : 'font-medium text-brand-800 hover:text-brand-950'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {item.passengers}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        {/* Related Vehicles */}
        {relatedCars.length > 0 && (
          <section className="border-t border-border bg-surface px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
            <div className="mx-auto container">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                    Explore more classes
                  </p>
                  <h2 className="font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                    Other vehicles in our fleet.
                  </h2>
                </div>
                <Link
                  href="/car-rental"
                  className="inline-flex items-center gap-2 border-b border-brand-950/30 pb-2 text-xs font-medium text-brand-950 transition hover:border-brand-600 hover:text-brand-600"
                >
                  View all {allCars.length} vehicles
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {relatedCars.map((item) => (
                  <CarCard key={item.slug} car={item} />
                ))}
              </div>
            </div>
          </section>
        )}

        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  )
}
