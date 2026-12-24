import { NextRequest, NextResponse } from 'next/server'
import { getCarRentals } from '@/lib/db'
import type { CarCategory } from '@/types/travel'

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET(request: NextRequest) {
  const category = (request.nextUrl.searchParams.get('category') ?? 'all') as
    | CarCategory
    | 'all'
  const data = getCarRentals({ category })
  return NextResponse.json(data, { headers: CACHE_HEADERS })
}
