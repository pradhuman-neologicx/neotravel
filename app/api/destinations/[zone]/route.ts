import { NextResponse } from 'next/server'
import { getJourneys, getStates, getZoneBySlug } from '@/lib/db'

type Context = { params: Promise<{ zone: string }> }

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET(_request: Request, { params }: Context) {
  const { zone: zoneSlug } = await params
  const zone = getZoneBySlug(zoneSlug)

  if (!zone) {
    return NextResponse.json({ error: 'Zone not found' }, { status: 404 })
  }

  const states = getStates(zoneSlug)
  const journeys = getJourneys({ zoneSlug })

  return NextResponse.json({ zone, states, journeys }, { headers: CACHE_HEADERS })
}
