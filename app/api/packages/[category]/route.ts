import { NextResponse } from 'next/server'
import { getJourneys, getPackageCategoryBySlug } from '@/lib/db'

type Context = { params: Promise<{ category: string }> }

const CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
}

export async function GET(_request: Request, { params }: Context) {
  const { category: slug } = await params
  const category = getPackageCategoryBySlug(slug)

  if (!category) {
    return NextResponse.json({ error: 'Package category not found' }, { status: 404 })
  }

  const packages = getJourneys({ categorySlug: slug })
  return NextResponse.json({ category, packages }, { headers: CACHE_HEADERS })
}
