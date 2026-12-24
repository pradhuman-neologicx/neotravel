'use client'

import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { PackageCard } from '@/components/packages/packages-catalog'
import { FilterPills } from '@/components/shared/filter-pills'
import { fetchJourneys } from '@/lib/api'
import type { Journey } from '@/types/travel'

interface JourneysBrowserProps {
  initialJourneys: Journey[]
}

const REGIONS = [
  'All journeys',
  'North India',
  'Rajasthan',
  'Thar Desert',
  'West India',
  'South India',
] as const

export function JourneysBrowser({ initialJourneys }: JourneysBrowserProps) {
  const [region, setRegion] = useState<string>('All journeys')

  const { data: journeys = initialJourneys } = useQuery({
    queryKey: ['journeys', region],
    queryFn: () => fetchJourneys({ region }),
    initialData:
      region === 'All journeys'
        ? initialJourneys
        : initialJourneys.filter((j) => j.region === region),
  })

  return (
    <div>
      <FilterPills
        items={REGIONS}
        active={region}
        onSelect={setRegion}
        ariaLabel="Filter journeys by region"
        className="mb-10"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {journeys.map((journey, idx) => (
          <PackageCard key={journey.slug} journey={journey} priority={idx < 3} />
        ))}
      </div>
    </div>
  )
}
