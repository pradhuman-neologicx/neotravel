import type { Metadata } from 'next'
import { JourneysBrowser } from '@/components/journeys/journeys-browser'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { ContactBanner } from '@/components/shared/contact-banner'
import { PageHero } from '@/components/shared/page-hero'
import { getJourneys, getZones } from '@/lib/db'
import { canonicalUrl } from '@/lib/site'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Curated Private Journeys',
  description:
    'Browse sample private India itineraries across North, West, South and East India — starting points tailored entirely around your pace.',
  alternates: { canonical: canonicalUrl('/journeys') },
}

export default function JourneysPage() {
  const zones = getZones({ includeStates: true })
  const journeys = getJourneys()

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        <PageHero
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Journeys' }]}
          eyebrow="Tailor-made itineraries"
          showEyebrowLine
          title={
            <>
              A starting point,{' '}
              <em className="font-normal text-accent">never a template.</em>
            </>
          }
          description="Every journey below can be lengthened, slowed down, or combined across zones. Filter by region to spark your next trip."
        />

        <section className="mx-auto container px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
          <JourneysBrowser initialJourneys={journeys} />
        </section>

        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  )
}
