import { NextResponse } from 'next/server'
import {
  getCities,
  getCityBySlugs,
  getJourneys,
  getStateBySlugs,
  getZoneBySlug,
} from '@/lib/db'

type Context = { params: Promise<{ zone: string; state: string; city: string }> }

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET(_request: Request, { params }: Context) {
  const { zone: zoneSlug, state: stateSlug, city: citySlug } = await params
  const zone = getZoneBySlug(zoneSlug)
  const state = getStateBySlugs(zoneSlug, stateSlug)
  const city = getCityBySlugs(zoneSlug, stateSlug, citySlug)

  if (!zone || !state || !city) {
    return NextResponse.json({ error: 'City not found' }, { status: 404 })
  }

  const nearbyCities = getCities({ zoneSlug }).filter((c) => c.slug !== city.slug).slice(0, 3)
  const journeys = getJourneys({ citySlug })

  return NextResponse.json(
    { zone, state, city, nearbyCities, journeys },
    { headers: CACHE_HEADERS }
  )
}
