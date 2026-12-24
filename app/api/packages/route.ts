import { NextResponse } from 'next/server'
import { getJourneys, getPackageCategories } from '@/lib/db'

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET() {
  return NextResponse.json(
    {
      categories: getPackageCategories(),
      packages: getJourneys(),
    },
    { headers: CACHE_HEADERS }
  )
}
