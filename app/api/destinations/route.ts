import { NextRequest, NextResponse } from 'next/server'
import { getStates, getZones } from '@/lib/db'

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET(request: NextRequest) {
  const includeStates = request.nextUrl.searchParams.get('includeStates') !== 'false'
  const zoneSlug = request.nextUrl.searchParams.get('zone') ?? undefined

  const zones = getZones({ includeStates })
  const states = getStates(zoneSlug)

  return NextResponse.json({ zones, states }, { headers: CACHE_HEADERS })
}
