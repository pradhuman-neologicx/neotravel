import Image from 'next/image'
import type { ReactNode } from 'react'
import {
  Breadcrumbs,
  type BreadcrumbItem,
} from '@/components/layout/breadcrumbs'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[]
  eyebrow: string
  showEyebrowLine?: boolean
  title: ReactNode
  description: string
  backgroundImage?: string
  rightSlot?: ReactNode
  className?: string
}

/**
 * Shared editorial dark hero banner with panoramic background imagery,
 * used consistently across Contact, About, Destinations, Journeys, and Packages.
 */
export function PageHero({
  breadcrumbs,
  eyebrow,
  showEyebrowLine = false,
  title,
  description,
  backgroundImage = '/images/page-hero-bg.jpg',
  rightSlot,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden bg-brand-950 px-5 pb-16 pt-10 text-white sm:px-8 sm:pb-24 lg:px-14',
        className
      )}
    >
      <Image
        src={backgroundImage}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-[center_40%]"
      />
      {/* Left-weighted editorial scrim so headlines stay crisp while the palace shines right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-950/92 via-brand-950/72 to-brand-950/28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/55 via-transparent to-brand-950/35"
      />

      <div className="relative mx-auto container">
        <Breadcrumbs inverted items={breadcrumbs} />

        <div
          className={cn(
            'mt-10',
            rightSlot && 'grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr]'
          )}
        >
          <div>
            <p
              className={cn(
                'mb-5 text-[10px] font-medium uppercase tracking-[0.22em] text-accent',
                showEyebrowLine && 'flex items-center gap-3'
              )}
            >
              {showEyebrowLine && (
                <span aria-hidden="true" className="h-px w-8 bg-accent" />
              )}
              {eyebrow}
            </p>
            <h1 className="max-w-4xl font-serif text-[clamp(3.1rem,7.6vw,6.6rem)] leading-[0.94] tracking-[-0.045em] text-balance">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/82 sm:text-base sm:leading-8">
              {description}
            </p>
          </div>

          {rightSlot}
        </div>
      </div>
    </section>
  )
}
