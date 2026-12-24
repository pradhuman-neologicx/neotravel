export interface Zone {
  slug: string
  name: string
  shortName: string
  tagline: string
  eyebrow: string
  description: string
  heroImage: string
  heroImageAlt: string
  cardImage: string
  cardImageAlt: string
  badge: string
  bestSeason: string
  idealDuration: string
  highlights: string[]
  order: number
}

export interface StateRegion {
  slug: string
  zoneSlug: string
  name: string
  capital: string
  eyebrow: string
  description: string
  story: string
  image: string
  imageAlt: string
  badge: string
  bestSeason: string
  idealDuration: string
  knownFor: string[]
  order: number
}

export interface City {
  slug: string
  stateSlug: string
  zoneSlug: string
  name: string
  eyebrow: string
  description: string
  story: string
  image: string
  imageAlt: string
  badge: string
  highlights: string[]
  bestFor: string
  stay: string
  bestSeason: string
  coordinates: {
    lat: number
    lng: number
  }
  featured?: boolean
}

export interface DayPlan {
  day: number
  title: string
  location: string
  summary: string
}

export interface PackageCategory {
  slug: string
  name: string
  shortName: string
  badge: string
  durationRange: string
  eyebrow: string
  tagline: string
  description: string
  image: string
  imageAlt: string
  zoneSlug: string
  customOnly?: boolean
  order: number
}

export interface EnrichedPackageCategory extends PackageCategory {
  packageCount: number
  href: string
}

export interface Journey {
  slug: string
  title: string
  categorySlug: string
  region: string
  zoneSlug: string
  stateSlugs: string[]
  citySlugs: string[]
  duration: string
  nights: number
  daysCount: number
  citiesCount: number
  stops: string[]
  monuments: string[]
  pace: 'Relaxed' | 'Balanced' | 'Active'
  season: string
  tag: string
  image: string
  imageAlt: string
  description: string
  overview: string
  highlights: string[]
  inclusions: string[]
  startingFrom: string
  itinerary: DayPlan[]
  featured?: boolean
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  journey: string
  year: string
  rating: number
}

export interface InquiryPayload {
  name: string
  email: string
  phone?: string
  destination?: string
  travelWindow?: string
  travelers?: string
  pace?: string
  message: string
}

export interface SearchResult {
  id: string
  type: 'zone' | 'state' | 'city' | 'journey' | 'car'
  title: string
  subtitle: string
  href: string
  image: string
}

export type CarCategory = 'Sedan' | 'SUV & MPV' | 'Luxury' | 'Tempo Traveller' | 'Coach'

export interface CarGalleryImage {
  src: string
  alt: string
  label: string
}

export interface CarFaq {
  question: string
  answer: string
}

export interface CarRental {
  slug: string
  name: string
  modelHint: string
  category: CarCategory
  badge: string
  passengers: string
  luggage: string
  seatsCount: number
  ac: string
  fuelType: string
  transmission: string
  permit: string
  idealTripLength: string
  driverIncluded: string
  image: string
  imageAlt: string
  gallery: CarGalleryImage[]
  tagline: string
  overview: string
  onBoardAmenities: string[]
  features: string[]
  included: string[]
  notIncluded: string[]
  idealRoutes: string[]
  faqs: CarFaq[]
  bestFor: string
  featured?: boolean
  order: number
}

export interface EnrichedState extends StateRegion {
  zoneName: string
  cityCount: number
  href: string
}

export interface EnrichedCity extends City {
  stateName: string
  zoneName: string
  href: string
}

export interface EnrichedZone extends Zone {
  stateCount: number
  cityCount: number
  href: string
  states?: EnrichedState[]
}
