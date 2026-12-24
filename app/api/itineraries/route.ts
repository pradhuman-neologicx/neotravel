import { NextResponse } from 'next/server'
import { getJourneys } from '@/lib/db'

/** Legacy alias kept for backwards compatibility; delegates to the unified mock DB. */
export async function GET() {
  const journeys = getJourneys().map((j) => ({
    ...j,
    id: j.slug,
  }))
  return NextResponse.json(journeys, {
    headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
  })
}
