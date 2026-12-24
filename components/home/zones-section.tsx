import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { EditorialCard } from '@/components/shared/editorial-card'
import { SectionHeading } from '@/components/shared/section-heading'
import type { EnrichedZone } from '@/types/travel'

interface ZonesSectionProps {
  zones: EnrichedZone[]
}

export function ZonesSection({ zones }: ZonesSectionProps) {
  return (
    <section
      id="zones"
      className="mx-auto container px-5 pb-20 sm:px-8 sm:pb-28 lg:px-14 lg:pb-32"
    >
      <SectionHeading
        eyebrow="Explore by zone"
        title={
          <>
            Four regions.
            <br />
            <em className="font-normal text-brand-600">Endless rhythms.</em>
          </>
        }
        description="Start with a zone, narrow down to a state, then wander city by city — every route shaped around your season and pace."
      />

      <div className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
        {zones.map((zone) => (
          <EditorialCard
            key={zone.slug}
            href={zone.href}
            image={zone.cardImage}
            imageAlt={zone.cardImageAlt}
            badge={zone.badge}
            eyebrow={zone.eyebrow}
            meta={`${zone.stateCount} states · ${zone.cityCount} places`}
            title={zone.name}
            description={zone.tagline}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="/destinations"
          className="group inline-flex items-center gap-3 border-b border-brand-950/30 pb-3 text-xs font-medium tracking-wide text-brand-950 transition hover:border-brand-600 hover:text-brand-600"
        >
          Browse all zones, states &amp; cities
          <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
