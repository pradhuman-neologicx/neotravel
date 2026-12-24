import type { MetadataRoute } from 'next'
import {
  getCarRentals,
  getCities,
  getJourneys,
  getPackageCategories,
  getStates,
  getZones,
} from '@/lib/db'
import { SITE } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const zones = getZones()
  const states = getStates()
  const cities = getCities()
  const categories = getPackageCategories()
  const journeys = getJourneys()
  const cars = getCarRentals()

  return [
    { url: SITE.url, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE.url}/car-rental`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    ...cars.map((car) => ({
      url: `${SITE.url}/car-rental/${car.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE.url}/packages`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    ...categories.map((cat) => ({
      url: `${SITE.url}${cat.href}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { url: `${SITE.url}/destinations`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    ...zones.map((z) => ({
      url: `${SITE.url}${z.href}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...states.map((s) => ({
      url: `${SITE.url}${s.href}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...cities.map((c) => ({
      url: `${SITE.url}${c.href}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE.url}/journeys`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    ...journeys.map((j) => ({
      url: `${SITE.url}/journeys/${j.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE.url}/about`, lastModified, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${SITE.url}/contact`, lastModified, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${SITE.url}/privacy-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE.url}/terms-and-conditions`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE.url}/cancellation-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE.url}/cookie-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
