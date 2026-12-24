import { NextRequest, NextResponse } from 'next/server'
import { searchCatalog } from '@/lib/db'

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q') ?? ''
  const results = searchCatalog(query)

  return NextResponse.json(
    { query, results },
    { headers: { 'Cache-Control': 'private, max-age=30' } }
  )
}
