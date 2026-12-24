import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { PackagesCatalog } from '@/components/packages/packages-catalog'
import { ContactBanner } from '@/components/shared/contact-banner'
import { PageHero } from '@/components/shared/page-hero'
import { SectionHeading } from '@/components/shared/section-heading'
import { getJourneys, getPackageCategories, getZones } from '@/lib/db'
import { canonicalUrl } from '@/lib/site'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Tour Packages & Private Circuits',
  description:
    'Explore 33 private, tailor-made India tour packages across 9 signature collections — Golden Triangle, Rajasthan, Wildlife Safaris, Kerala, Gujarat, South India, Odisha and Wellness.',
  alternates: { canonical: canonicalUrl('/packages') },
}

export default function PackagesPage() {
  const zones = getZones({ includeStates: true })
  const categories = getPackageCategories()
  const packages = getJourneys()

  const activeCategories = categories.filter((c) => !c.customOnly)
  const customCategories = categories.filter((c) => c.customOnly)

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        <PageHero
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Packages' }]}
          eyebrow={`9 collections · ${packages.length} sample circuits`}
          showEyebrowLine
          title={
            <>
              Curated routes,{' '}
              <em className="font-normal text-accent">built around you.</em>
            </>
          }
          description="Every journey includes a private chauffeured car, hand-picked stays, and local hosts. Treat these circuits as inspiration — lengthen any stop, swap hotels, or combine regions freely."
          rightSlot={
            <div className="grid grid-cols-3 divide-x divide-white/15 border border-white/15 bg-brand-950/45 backdrop-blur-md">
              <div className="p-4 sm:p-5">
                <p className="font-serif text-3xl text-white sm:text-4xl">
                  {packages.length}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-brand-200">
                  Routes
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="font-serif text-3xl text-white sm:text-4xl">
                  {categories.length}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-brand-200">
                  Themes
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="font-serif text-3xl text-white sm:text-4xl">
                  100%
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-brand-200">
                  Private
                </p>
              </div>
            </div>
          }
        />

        {/* Browse by Collection — Asymmetric Magazine Grid */}
        <section className="mx-auto container px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
          <SectionHeading
            eyebrow="Browse by collection"
            title={
              <>
                Six signature circuits.
                <br />
                <em className="font-normal text-brand-600">Distinct rhythms.</em>
              </>
            }
            description="Start with a curated theme — from quick Golden Triangle extensions to month-long wildlife odysseys."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {activeCategories.map((cat, index) => (
              <Link
                key={cat.slug}
                href={cat.href}
                className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden bg-brand-950 p-6 text-white sm:min-h-[360px] sm:p-7"
              >
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  priority={index < 3}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/92 via-brand-950/40 to-brand-950/25 transition group-hover:from-brand-950/95" />

                <div className="relative flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/35 bg-brand-950/35 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    {cat.badge}
                  </span>
                  <span className="font-mono text-[10px] tracking-wide text-brand-200">
                    {cat.packageCount} routes · {cat.durationRange}
                  </span>
                </div>

                <div className="relative">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
                    {cat.eyebrow}
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <h2 className="font-serif text-3xl leading-[1.06] tracking-[-0.025em] sm:text-[34px]">
                      {cat.name}
                    </h2>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/50 bg-brand-950/25 backdrop-blur-sm transition duration-300 group-hover:border-white group-hover:bg-white group-hover:text-brand-950">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <p className="mt-3 line-clamp-2 text-xs leading-6 text-white/80">
                    {cat.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* All 33 Packages Interactive Catalog */}
        <section
          id="all-packages"
          className="border-y border-border bg-surface px-5 py-16 sm:px-8 sm:py-24 lg:px-14"
        >
          <div className="mx-auto container">
            <SectionHeading
              eyebrow="Full itinerary library"
              title={
                <>
                  Find your exact{' '}
                  <em className="font-normal text-brand-600">starting route.</em>
                </>
              }
              description="Filter all 33 packages by collection, trip length, city stop or landmark. Prices are tailored individually around your dates and stay style."
            />

            <div className="mt-10">
              <PackagesCatalog categories={categories} packages={packages} />
            </div>
          </div>
        </section>

        {/* Bespoke on Request Collections */}
        <section className="mx-auto container px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                <Sparkles className="size-3.5" />
                Crafted solely on request
              </p>
              <h2 className="font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.035em] text-foreground">
                Three collections built{' '}
                <em className="font-normal text-brand-600">from a blank page.</em>
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-6 text-muted-foreground sm:text-sm sm:leading-7">
              Odisha’s tribal craft belt, custom Himalayan North India routes, and
              restorative Yoga &amp; Ayurveda retreats are shaped one-to-one with our
              Jaipur specialists.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {customCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={cat.href}
                className="group flex flex-col justify-between border border-border bg-card p-6 transition hover:border-brand-600 sm:p-7"
              >
                <div>
                  <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden bg-muted">
                    <Image
                      src={cat.image}
                      alt={cat.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-brand-950/20" />
                    <span className="absolute left-3 top-3 rounded-full bg-brand-950/80 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-accent backdrop-blur-sm">
                      Bespoke
                    </span>
                  </div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-brand-600">
                    {cat.eyebrow}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand-600">
                    {cat.name}
                  </h3>
                  <p className="mt-3 text-xs leading-6 text-muted-foreground sm:text-[13px]">
                    {cat.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-medium text-brand-950 transition group-hover:text-brand-600">
                  Request this collection
                  <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  )
}
