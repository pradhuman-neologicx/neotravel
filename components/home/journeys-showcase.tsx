import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/shared/section-heading'
import type { EnrichedPackageCategory } from '@/types/travel'

interface JourneysShowcaseProps {
  categories: EnrichedPackageCategory[]
  totalPackages: number
}

export function JourneysShowcase({
  categories,
  totalPackages,
}: JourneysShowcaseProps) {
  return (
    <section
      id="packages"
      className="bg-surface px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32"
    >
      <div className="mx-auto container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Signature tour collections"
            title={
              <>
                Nine ways to travel,
                <br />
                <em className="font-normal text-brand-600">never a template.</em>
              </>
            }
            description={`Browse ${totalPackages} private itineraries across Golden Triangle, Rajasthan, wildlife sanctuaries, Kerala, Gujarat, South India and bespoke retreats.`}
          />
          <Link
            href="/packages"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-brand-950 px-6 py-3.5 text-xs font-medium tracking-wide text-brand-50 transition hover:bg-brand-800 lg:self-auto"
          >
            Explore all {totalPackages} packages
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Unique editorial collection grid: 3 columns, crisp image + metadata bar */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.href}
              className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden bg-brand-950 p-6 text-white sm:min-h-[330px]"
            >
              <Image
                src={cat.image}
                alt={cat.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/92 via-brand-950/42 to-brand-950/25 transition duration-500 group-hover:from-brand-950/95" />

              <div className="relative flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-brand-950/35 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  {cat.customOnly && <Sparkles className="size-2.5 text-accent" />}
                  {cat.badge}
                </span>
                <span className="font-mono text-[10px] tracking-wide text-brand-200">
                  {cat.customOnly
                    ? 'Custom'
                    : `${cat.packageCount} ${cat.packageCount === 1 ? 'route' : 'routes'}`}
                </span>
              </div>

              <div className="relative">
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
                  {cat.eyebrow} · {cat.durationRange}
                </p>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <h3 className="font-serif text-[28px] leading-[1.06] tracking-[-0.02em] sm:text-[31px]">
                    {cat.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full border border-white/50 bg-brand-950/20 backdrop-blur-sm transition duration-300 group-hover:border-white group-hover:bg-white group-hover:text-brand-950"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <p className="mt-2.5 line-clamp-2 text-xs leading-6 text-white/80">
                  {cat.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-8">
          <Link
            href="/packages#all-packages"
            className="group inline-flex items-center gap-3 border-b border-brand-950/30 pb-3 text-xs font-medium tracking-wide text-brand-950 transition hover:border-brand-600 hover:text-brand-600"
          >
            Filter all {totalPackages} itineraries
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 border-b border-brand-950/30 pb-3 text-xs font-medium tracking-wide text-brand-950 transition hover:border-accent"
          >
            Let&apos;s tailor one for you
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
