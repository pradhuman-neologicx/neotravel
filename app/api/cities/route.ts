import { City, State } from 'country-state-city'
import { NextRequest, NextResponse } from 'next/server'

interface IndianCityOption {
  value: string
  city: string
  state: string
}

const POPULAR_KEYS = [
  'Jaipur|Rajasthan',
  'New Delhi|Delhi',
  'Delhi|Delhi',
  'Agra|Uttar Pradesh',
  'Udaipur|Rajasthan',
  'Jodhpur|Rajasthan',
  'Jaisalmer|Rajasthan',
  'Mumbai|Maharashtra',
  'Ahmedabad|Gujarat',
  'Kochi|Kerala',
  'Varanasi|Uttar Pradesh',
  'Goa|Goa',
  'Panaji|Goa',
  'Bengaluru|Karnataka',
  'Chennai|Tamil Nadu',
  'Kolkata|West Bengal',
]

let cachedCities: IndianCityOption[] | null = null

function getIndianCities(): IndianCityOption[] {
  if (cachedCities) return cachedCities

  const states = State.getStatesOfCountry('IN')
  const stateMap = new Map(states.map((s) => [s.isoCode, s.name]))
  const rawCities = City.getCitiesOfCountry('IN') ?? []

  cachedCities = rawCities.map((c) => {
    const state = stateMap.get(c.stateCode) ?? c.stateCode
    return {
      value: `${c.name}, ${state}`,
      city: c.name,
      state,
    }
  })

  return cachedCities
}

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get('q') ?? '').trim().toLowerCase()
  const all = getIndianCities()

  if (!q) {
    const popularSet = new Map<string, IndianCityOption>()
    for (const key of POPULAR_KEYS) {
      const [cityName, stateName] = key.split('|')
      const match = all.find(
        (item) =>
          item.city.toLowerCase() === cityName.toLowerCase() &&
          item.state.toLowerCase() === stateName.toLowerCase()
      )
      if (match && !popularSet.has(match.value)) {
        popularSet.set(match.value, match)
      }
    }
    return NextResponse.json(Array.from(popularSet.values()).slice(0, 14), {
      headers: { 'Cache-Control': 'public, s-maxage=86400' },
    })
  }

  const startsWith: IndianCityOption[] = []
  const includes: IndianCityOption[] = []

  for (const item of all) {
    const cityLower = item.city.toLowerCase()
    const fullLower = item.value.toLowerCase()
    if (cityLower.startsWith(q)) {
      startsWith.push(item)
    } else if (fullLower.includes(q)) {
      includes.push(item)
    }
    if (startsWith.length >= 20) break
  }

  const results = [...startsWith, ...includes].slice(0, 20)

  return NextResponse.json(results, {
    headers: { 'Cache-Control': 'public, s-maxage=3600' },
  })
}
