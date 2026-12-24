'use client'

import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { PackageCard } from '@/components/packages/packages-catalog'
import { SectionHeading } from '@/components/shared/section-heading'
import type { EnrichedPackageCategory, Journey } from '@/types/travel'
import { cn } from '@/lib/utils'

interface FeaturedPackagesSectionProps {
  categories: EnrichedPackageCategory[]
  packages: Journey[]
}

export function FeaturedPackagesSection({
  categories,
  packages,
}: FeaturedPackagesSectionProps) {
  const [selected, setSelected] = useState<string>('featured')

  const activeCategories = useMemo(
    () => categories.filter((c) => !c.customOnly),
    [categories]
  )

  const categoryLabelMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c.shortName])),
    [categories]
  )

  const visiblePackages = useMemo(() => {
    if (selected === 'featured') {
      const featured = packages.filter((p) => p.featured)
      return (featured.length >= 6 ? featured : packages).slice(0, 6)
    }
    return packages.filter((p) => p.categorySlug === selected).slice(0, 6)
  }, [packages, selected])

  const selectedCategoryObj = activeCategories.find((c) => c.slug === selected)

  return (
    <section
      id="featured-packages"
      className="bg-background px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32"
    >
      <div className="mx-auto container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Popular travel packages"
            title={
              <>
                Hand-picked routes,
                <br />
                <em className="font-normal text-brand-600">ready to tailor.</em>
              </>
            }
            description="Preview real day-by-day itineraries with route stops, landmark highlights, and flexible pacing — customise any trip around your dates."
          />

          <Link
            href={selectedCategoryObj ? selectedCategoryObj.href : '/packages#all-packages'}
            className="group inline-flex shrink-0 items-center gap-2.5 self-start border-b border-brand-950/30 pb-2.5 text-xs font-medium tracking-wide text-brand-950 transition hover:border-brand-600 hover:text-brand-600 lg:self-auto"
          >
            {selectedCategoryObj
              ? `All ${selectedCategoryObj.shortName} packages (${selectedCategoryObj.packageCount})`
              : `Browse all ${packages.length} packages`}
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter showcased packages by collection"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selected === 'featured'}
            onClick={() => setSelected('featured')}
            className={cn(
              'rounded-full border px-4 py-2 text-[11px] font-medium tracking-wide transition',
              selected === 'featured'
                ? 'border-brand-950 bg-brand-950 text-brand-50'
                : 'border-border bg-card text-brand-800 hover:border-brand-600 hover:text-brand-950'
            )}
          >
            Featured picks
          </button>
          {activeCategories.map((cat) => {
            const active = selected === cat.slug
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat.slug)}
                className={cn(
                  'rounded-full border px-4 py-2 text-[11px] font-medium tracking-wide transition',
                  active
                    ? 'border-brand-950 bg-brand-950 text-brand-50'
                    : 'border-border bg-card text-brand-800 hover:border-brand-600 hover:text-brand-950'
                )}
              >
                {cat.shortName}
                <span
                  className={cn(
                    'ml-1.5 font-mono text-[10px]',
                    active ? 'text-brand-200' : 'text-muted-foreground'
                  )}
                >
                  {cat.packageCount}
                </span>
              </button>
            )
          })}
        </div>

        {/* Showcased Packages Grid */}
        <m.div
          layout
          className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {visiblePackages.map((pkg, idx) => (
              <m.div
                key={pkg.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <PackageCard
                  journey={pkg}
                  categoryLabel={categoryLabelMap.get(pkg.categorySlug)}
                />
              </m.div>
            ))}
          </AnimatePresence>
        </m.div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/packages#all-packages"
            className="group inline-flex items-center gap-3 rounded-full bg-brand-950 px-7 py-3.5 text-xs font-medium tracking-wide text-brand-50 transition hover:bg-brand-800"
          >
            View all {packages.length} travel packages
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 border-b border-brand-950/30 pb-2 text-xs font-medium tracking-wide text-brand-950 transition hover:border-brand-600 hover:text-brand-600"
          >
            Request a custom itinerary
            <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
