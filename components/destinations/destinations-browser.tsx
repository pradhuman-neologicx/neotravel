'use client'

import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { EditorialCard } from '@/components/shared/editorial-card'
import { FilterPills } from '@/components/shared/filter-pills'
import { fetchDestinations } from '@/lib/api'
import type { EnrichedState, EnrichedZone } from '@/types/travel'

interface DestinationsBrowserProps {
  initialZones: EnrichedZone[]
  initialStates: EnrichedState[]
}

export function DestinationsBrowser({
  initialZones,
  initialStates,
}: DestinationsBrowserProps) {
  const [selectedZone, setSelectedZone] = useState<string>('All zones')

  const { data } = useQuery({
    queryKey: ['destinations'],
    queryFn: () => fetchDestinations(true),
    initialData: { zones: initialZones, states: initialStates },
  })

  const zones = data.zones
  const states = data.states

  const zoneFilterItems = ['All zones', ...zones.map((z) => z.name)]
  const activeZoneObj = zones.find((z) => z.name === selectedZone)

  const visibleStates = activeZoneObj
    ? states.filter((s) => s.zoneSlug === activeZoneObj.slug)
    : states

  return (
    <div className="flex flex-col gap-20">
      {/* Zones grid */}
      <section>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Step 1 · Choose a zone
            </p>
            <h2 className="font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
              Explore by region.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            Click any zone to browse its states, or filter the state directory
            directly below.
          </p>
        </div>

        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
          {zones.map((zone, idx) => (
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
              priority={idx < 2}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ))}
        </div>
      </section>

      {/* States directory with live pill filter */}
      <section className="border-t border-border pt-16">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Step 2 · Browse states &amp; territories
            </p>
            <h2 className="font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
              {selectedZone === 'All zones' ? 'All states.' : `${selectedZone} states.`}
            </h2>
          </div>
          <FilterPills
            items={zoneFilterItems}
            active={selectedZone}
            onSelect={setSelectedZone}
            ariaLabel="Filter states by zone"
          />
        </div>

        <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
          {visibleStates.map((state) => (
            <EditorialCard
              key={`${state.zoneSlug}-${state.slug}`}
              href={state.href}
              image={state.image}
              imageAlt={state.imageAlt}
              badge={state.badge}
              eyebrow={state.zoneName}
              meta={`${state.cityCount} ${state.cityCount === 1 ? 'place' : 'places'}`}
              title={state.name}
              description={state.description}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
