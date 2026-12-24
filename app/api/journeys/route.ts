import { NextRequest, NextResponse } from 'next/server'
import { getJourneys } from '@/lib/db'

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams
  const zoneSlug = sp.get('zone') ?? undefined
  const stateSlug = sp.get('state') ?? undefined
  const citySlug = sp.get('city') ?? undefined
  const categorySlug = sp.get('category') ?? undefined
  const region = sp.get('region') ?? undefined
  const featuredParam = sp.get('featured')
  const featured =
    featuredParam === 'true' ? true : featuredParam === 'false' ? false : undefined

  const data = getJourneys({
    zoneSlug,
    stateSlug,
    citySlug,
    categorySlug,
    region,
    featured,
  })

  return NextResponse.json(data, { headers: CACHE_HEADERS })
}
