import { NextResponse } from 'next/server'
import { getCities, getJourneys, getStateBySlugs, getZoneBySlug } from '@/lib/db'

type Context = { params: Promise<{ zone: string; state: string }> }

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET(_request: Request, { params }: Context) {
  const { zone: zoneSlug, state: stateSlug } = await params
  const zone = getZoneBySlug(zoneSlug)
  const state = getStateBySlugs(zoneSlug, stateSlug)

  if (!zone || !state) {
    return NextResponse.json({ error: 'State not found' }, { status: 404 })
  }

  const cities = getCities({ zoneSlug, stateSlug })
  const journeys = getJourneys({ stateSlug })

  return NextResponse.json(
    { zone, state, cities, journeys },
    { headers: CACHE_HEADERS }
  )
}
