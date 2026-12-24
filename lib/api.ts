import type {
  EnrichedCity,
  EnrichedState,
  EnrichedZone,
  InquiryPayload,
  Journey,
  SearchResult,
} from '@/types/travel'

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init)
  if (!response.ok) {
    const errorBody = await response.json().catch(() => null)
    throw new Error(errorBody?.error ?? `Request failed (${response.status})`)
  }
  return response.json() as Promise<T>
}

export function fetchDestinations(includeStates = true) {
  return fetchJson<{ zones: EnrichedZone[]; states: EnrichedState[] }>(
    `/api/destinations?includeStates=${includeStates ? 'true' : 'false'}`
  )
}

export function fetchZone(zoneSlug: string) {
  return fetchJson<{ zone: EnrichedZone; states: EnrichedState[]; journeys: Journey[] }>(
    `/api/destinations/${encodeURIComponent(zoneSlug)}`
  )
}

export function fetchState(zoneSlug: string, stateSlug: string) {
  return fetchJson<{
    zone: EnrichedZone
    state: EnrichedState
    cities: EnrichedCity[]
    journeys: Journey[]
  }>(`/api/destinations/${encodeURIComponent(zoneSlug)}/${encodeURIComponent(stateSlug)}`)
}

export function fetchCity(zoneSlug: string, stateSlug: string, citySlug: string) {
  return fetchJson<{
    zone: EnrichedZone
    state: EnrichedState
    city: EnrichedCity
    nearbyCities: EnrichedCity[]
    journeys: Journey[]
  }>(
    `/api/destinations/${encodeURIComponent(zoneSlug)}/${encodeURIComponent(stateSlug)}/${encodeURIComponent(citySlug)}`
  )
}

export function fetchJourneys(params?: {
  zone?: string
  region?: string
  category?: string
  featured?: boolean
}) {
  const search = new URLSearchParams()
  if (params?.zone) search.set('zone', params.zone)
  if (params?.region && params.region !== 'All journeys') search.set('region', params.region)
  if (params?.category && params.category !== 'all') search.set('category', params.category)
  if (params?.featured) search.set('featured', 'true')
  const qs = search.toString()
  return fetchJson<Journey[]>(`/api/journeys${qs ? `?${qs}` : ''}`)
}

export function fetchSearch(query: string) {
  return fetchJson<{ query: string; results: SearchResult[] }>(
    `/api/search?q=${encodeURIComponent(query)}`
  )
}

export function submitInquiry(payload: InquiryPayload) {
  return fetchJson<{ id: string; status: string; message: string }>('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}
