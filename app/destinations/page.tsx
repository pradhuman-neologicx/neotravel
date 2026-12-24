import type { Metadata } from 'next'
import { DestinationsBrowser } from '@/components/destinations/destinations-browser'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { ContactBanner } from '@/components/shared/contact-banner'
import { PageHero } from '@/components/shared/page-hero'
import { getCatalogCounts, getStates, getZones } from '@/lib/db'
import { canonicalUrl } from '@/lib/site'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Destinations — Zones, States & Cities Across India',
  description:
    'Explore India zone by zone: North, West, South and East India — then browse states like Rajasthan, Gujarat, Kerala and Sikkim down to individual cities.',
  alternates: { canonical: canonicalUrl('/destinations') },
}

export default function DestinationsPage() {
  const zones = getZones({ includeStates: true })
  const states = getStates()
  const counts = getCatalogCounts()

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        <PageHero
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Destinations' },
          ]}
          eyebrow={`${counts.zones} Zones · ${counts.states} States · ${counts.cities} Places`}
          showEyebrowLine
          title={
            <>
              India, mapped at <em className="font-normal text-accent">your pace.</em>
            </>
          }
          description="Start by choosing a zone — North, West, South or East — then step deeper into each state and city to uncover the stories worth staying longer for."
        />

        <section className="mx-auto container px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
          <DestinationsBrowser initialZones={zones} initialStates={states} />
        </section>

        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  )
}
