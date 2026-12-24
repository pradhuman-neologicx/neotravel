import { NextResponse } from 'next/server'
import { getJourneyBySlug } from '@/lib/db'

type Context = { params: Promise<{ slug: string }> }

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params
  const journey = getJourneyBySlug(slug)

  if (!journey) {
    return NextResponse.json({ error: 'Journey not found' }, { status: 404 })
  }

  return NextResponse.json(journey, { headers: CACHE_HEADERS })
}
