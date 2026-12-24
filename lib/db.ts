import {
  carRentals,
  cities,
  journeys,
  packageCategories,
  states,
  testimonials,
  zones,
} from '@/data/mock-db'
import type {
  CarCategory,
  CarRental,
  EnrichedCity,
  EnrichedPackageCategory,
  EnrichedState,
  EnrichedZone,
  Journey,
  SearchResult,
  Testimonial,
} from '@/types/travel'

/**
 * Server-side Mock DB repository.
 * Used directly by Server Components and `generateStaticParams` for zero-latency
 * static rendering, and by Next.js Route Handlers under `/app/api/*` so client
 * fetches and external integrations hit real REST endpoints backed by one source of truth.
 */

function enrichState(state: (typeof states)[number]): EnrichedState {
  const zone = zones.find((z) => z.slug === state.zoneSlug)
  const cityCount = cities.filter(
    (c) => c.zoneSlug === state.zoneSlug && c.stateSlug === state.slug
  ).length
  return {
    ...state,
    zoneName: zone?.name ?? state.zoneSlug,
    cityCount,
    href: `/destinations/${state.zoneSlug}/${state.slug}`,
  }
}

function enrichCity(city: (typeof cities)[number]): EnrichedCity {
  const zone = zones.find((z) => z.slug === city.zoneSlug)
  const state = states.find(
    (s) => s.zoneSlug === city.zoneSlug && s.slug === city.stateSlug
  )
  return {
    ...city,
    stateName: state?.name ?? city.stateSlug,
    zoneName: zone?.name ?? city.zoneSlug,
    href: `/destinations/${city.zoneSlug}/${city.stateSlug}/${city.slug}`,
  }
}

function enrichZone(zone: (typeof zones)[number], includeStates = false): EnrichedZone {
  const zoneStates = states
    .filter((s) => s.zoneSlug === zone.slug)
    .sort((a, b) => a.order - b.order)
    .map(enrichState)
  const cityCount = cities.filter((c) => c.zoneSlug === zone.slug).length

  return {
    ...zone,
    stateCount: zoneStates.length,
    cityCount,
    href: `/destinations/${zone.slug}`,
    ...(includeStates ? { states: zoneStates } : {}),
  }
}

// ---------- ZONES ----------
export function getZones(options?: { includeStates?: boolean }): EnrichedZone[] {
  return [...zones]
    .sort((a, b) => a.order - b.order)
    .map((zone) => enrichZone(zone, options?.includeStates))
}

export function getZoneBySlug(zoneSlug: string): EnrichedZone | undefined {
  const zone = zones.find((z) => z.slug === zoneSlug)
  if (!zone) return undefined
  return enrichZone(zone, true)
}

// ---------- STATES ----------
export function getStates(zoneSlug?: string): EnrichedState[] {
  return states
    .filter((s) => !zoneSlug || s.zoneSlug === zoneSlug)
    .sort((a, b) => a.order - b.order)
    .map(enrichState)
}

export function getStateBySlugs(
  zoneSlug: string,
  stateSlug: string
): EnrichedState | undefined {
  const state = states.find(
    (s) => s.zoneSlug === zoneSlug && s.slug === stateSlug
  )
  if (!state) return undefined
  return enrichState(state)
}

// ---------- CITIES ----------
export function getCities(filter?: {
  zoneSlug?: string
  stateSlug?: string
  featured?: boolean
}): EnrichedCity[] {
  return cities
    .filter((c) => {
      if (filter?.zoneSlug && c.zoneSlug !== filter.zoneSlug) return false
      if (filter?.stateSlug && c.stateSlug !== filter.stateSlug) return false
      if (filter?.featured !== undefined && Boolean(c.featured) !== filter.featured)
        return false
      return true
    })
    .map(enrichCity)
}

export function getCityBySlugs(
  zoneSlug: string,
  stateSlug: string,
  citySlug: string
): EnrichedCity | undefined {
  const city = cities.find(
    (c) =>
      c.zoneSlug === zoneSlug &&
      c.stateSlug === stateSlug &&
      c.slug === citySlug
  )
  if (!city) return undefined
  return enrichCity(city)
}

export function getCityByLegacySlug(citySlug: string): EnrichedCity | undefined {
  const city = cities.find((c) => c.slug === citySlug)
  if (!city) return undefined
  return enrichCity(city)
}

// ---------- PACKAGE CATEGORIES ----------
function enrichCategory(
  category: (typeof packageCategories)[number]
): EnrichedPackageCategory {
  const packageCount = journeys.filter(
    (j) => j.categorySlug === category.slug
  ).length
  return {
    ...category,
    packageCount,
    href: `/packages/${category.slug}`,
  }
}

export function getPackageCategories(): EnrichedPackageCategory[] {
  return [...packageCategories]
    .sort((a, b) => a.order - b.order)
    .map(enrichCategory)
}

export function getPackageCategoryBySlug(
  slug: string
): EnrichedPackageCategory | undefined {
  const cat = packageCategories.find((c) => c.slug === slug)
  if (!cat) return undefined
  return enrichCategory(cat)
}

// ---------- JOURNEYS / PACKAGES ----------
export function getJourneys(filter?: {
  zoneSlug?: string
  stateSlug?: string
  citySlug?: string
  categorySlug?: string
  region?: string
  featured?: boolean
}): Journey[] {
  return journeys.filter((j) => {
    if (filter?.zoneSlug && j.zoneSlug !== filter.zoneSlug) return false
    if (filter?.stateSlug && !j.stateSlugs.includes(filter.stateSlug)) return false
    if (filter?.citySlug && !j.citySlugs.includes(filter.citySlug)) return false
    if (
      filter?.categorySlug &&
      filter.categorySlug !== 'all' &&
      j.categorySlug !== filter.categorySlug
    )
      return false
    if (filter?.region && filter.region !== 'All journeys' && j.region !== filter.region)
      return false
    if (filter?.featured !== undefined && Boolean(j.featured) !== filter.featured)
      return false
    return true
  })
}

export function getJourneyBySlug(slug: string): Journey | undefined {
  return journeys.find((j) => j.slug === slug)
}

export function getRelatedJourneys(journey: Journey, limit = 3): Journey[] {
  const sameCategory = journeys.filter(
    (j) => j.slug !== journey.slug && j.categorySlug === journey.categorySlug
  )
  const otherZone = journeys.filter(
    (j) =>
      j.slug !== journey.slug &&
      j.categorySlug !== journey.categorySlug &&
      j.zoneSlug === journey.zoneSlug
  )
  return [...sameCategory, ...otherZone].slice(0, limit)
}

// ---------- CAR RENTALS ----------
export function getCarRentals(filter?: {
  category?: CarCategory | 'all'
  featured?: boolean
}): CarRental[] {
  return [...carRentals]
    .sort((a, b) => a.order - b.order)
    .filter((car) => {
      if (filter?.category && filter.category !== 'all' && car.category !== filter.category)
        return false
      if (filter?.featured !== undefined && Boolean(car.featured) !== filter.featured)
        return false
      return true
    })
}

export function getCarRentalBySlug(slug: string): CarRental | undefined {
  return carRentals.find((c) => c.slug === slug)
}

export function getRelatedCarRentals(car: CarRental, limit = 3): CarRental[] {
  const sameCategory = carRentals.filter(
    (c) => c.slug !== car.slug && c.category === car.category
  )
  const others = carRentals.filter(
    (c) => c.slug !== car.slug && c.category !== car.category
  )
  return [...sameCategory, ...others].slice(0, limit)
}

// ---------- TESTIMONIALS ----------
export function getTestimonials(): Testimonial[] {
  return testimonials
}

// ---------- SEARCH ----------
export function searchCatalog(query: string): SearchResult[] {
  const q = query.trim().toLowerCase()
  if (!q) return []

  const results: SearchResult[] = []

  for (const z of getZones()) {
    if (
      z.name.toLowerCase().includes(q) ||
      z.tagline.toLowerCase().includes(q) ||
      z.description.toLowerCase().includes(q)
    ) {
      results.push({
        id: `zone-${z.slug}`,
        type: 'zone',
        title: z.name,
        subtitle: `Zone · ${z.stateCount} states, ${z.cityCount} places`,
        href: z.href,
        image: z.cardImage,
      })
    }
  }

  for (const s of getStates()) {
    if (
      s.name.toLowerCase().includes(q) ||
      s.capital.toLowerCase().includes(q) ||
      s.eyebrow.toLowerCase().includes(q) ||
      s.knownFor.some((k) => k.toLowerCase().includes(q))
    ) {
      results.push({
        id: `state-${s.zoneSlug}-${s.slug}`,
        type: 'state',
        title: s.name,
        subtitle: `${s.zoneName} · ${s.cityCount} ${s.cityCount === 1 ? 'place' : 'places'}`,
        href: s.href,
        image: s.image,
      })
    }
  }

  for (const c of getCities()) {
    if (
      c.name.toLowerCase().includes(q) ||
      c.stateName.toLowerCase().includes(q) ||
      c.eyebrow.toLowerCase().includes(q) ||
      c.bestFor.toLowerCase().includes(q)
    ) {
      results.push({
        id: `city-${c.zoneSlug}-${c.stateSlug}-${c.slug}`,
        type: 'city',
        title: c.name,
        subtitle: `${c.stateName}, ${c.zoneName}`,
        href: c.href,
        image: c.image,
      })
    }
  }

  for (const cat of getPackageCategories()) {
    if (
      cat.name.toLowerCase().includes(q) ||
      cat.eyebrow.toLowerCase().includes(q) ||
      cat.tagline.toLowerCase().includes(q)
    ) {
      results.push({
        id: `category-${cat.slug}`,
        type: 'journey',
        title: cat.name,
        subtitle: cat.customOnly
          ? 'Custom package collection'
          : `${cat.packageCount} curated packages · ${cat.durationRange}`,
        href: cat.href,
        image: cat.image,
      })
    }
  }

  for (const j of journeys) {
    if (
      j.title.toLowerCase().includes(q) ||
      j.region.toLowerCase().includes(q) ||
      j.tag.toLowerCase().includes(q) ||
      j.description.toLowerCase().includes(q) ||
      j.stops.some((stop) => stop.toLowerCase().includes(q)) ||
      j.monuments.some((m) => m.toLowerCase().includes(q))
    ) {
      results.push({
        id: `journey-${j.slug}`,
        type: 'journey',
        title: j.title,
        subtitle: `Package · ${j.duration}`,
        href: `/journeys/${j.slug}`,
        image: j.image,
      })
    }
  }

  for (const car of carRentals) {
    if (
      car.name.toLowerCase().includes(q) ||
      car.modelHint.toLowerCase().includes(q) ||
      car.category.toLowerCase().includes(q) ||
      car.bestFor.toLowerCase().includes(q) ||
      car.tagline.toLowerCase().includes(q)
    ) {
      results.push({
        id: `car-${car.slug}`,
        type: 'car',
        title: car.name,
        subtitle: `Car Rental · ${car.passengers}`,
        href: `/car-rental/${car.slug}`,
        image: car.image,
      })
    }
  }

  return results.slice(0, 14)
}

// ---------- STATIC PARAMS HELPERS ----------
export function getAllZoneParams() {
  return zones.map((z) => ({ zone: z.slug }))
}

export function getAllStateParams() {
  return states.map((s) => ({ zone: s.zoneSlug, state: s.slug }))
}

export function getAllCityParams() {
  return cities.map((c) => ({
    zone: c.zoneSlug,
    state: c.stateSlug,
    city: c.slug,
  }))
}

export function getAllPackageCategoryParams() {
  return packageCategories.map((c) => ({ category: c.slug }))
}

export function getAllJourneyParams() {
  return journeys.map((j) => ({ slug: j.slug }))
}

export function getAllCarRentalParams() {
  return carRentals.map((c) => ({ slug: c.slug }))
}

export function getCatalogCounts() {
  return {
    zones: zones.length,
    states: states.length,
    cities: cities.length,
    categories: packageCategories.length,
    journeys: journeys.length,
    cars: carRentals.length,
  }
}
