import { NextResponse } from 'next/server'
import { getCarRentalBySlug } from '@/lib/db'

type Context = { params: Promise<{ slug: string }> }

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params
  const car = getCarRentalBySlug(slug)

  if (!car) {
    return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 })
  }

  return NextResponse.json(car, { headers: CACHE_HEADERS })
}
