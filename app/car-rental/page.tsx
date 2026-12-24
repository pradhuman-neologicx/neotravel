import type { Metadata } from 'next'
import { CarFront, Clock, ShieldCheck, UserCheck } from 'lucide-react'
import { CarRentalCatalog } from '@/components/car-rental/car-rental-catalog'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { ContactBanner } from '@/components/shared/contact-banner'
import { PageHero } from '@/components/shared/page-hero'
import { SectionHeading } from '@/components/shared/section-heading'
import { getCarRentals, getZones } from '@/lib/db'
import { canonicalUrl } from '@/lib/site'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Car Rental with Driver in India',
  description:
    'Private chauffeured car rental across India — sedans, Innova Crysta, Hycross hybrid, Fortuner SUV, Tempo Travellers, and luxury AC coaches with transparent all-inclusive quotes.',
  alternates: { canonical: canonicalUrl('/car-rental') },
}

const PROMISES = [
  {
    icon: UserCheck,
    title: 'Vetted English-speaking drivers',
    desc: 'Courteous, uniformed local chauffeurs who know mountain passes, heritage alleys, and quiet food stops firsthand.',
  },
  {
    icon: ShieldCheck,
    title: 'All-inclusive transparent quotes',
    desc: 'Fuel, expressway tolls, interstate permits, parking, and driver allowances are clearly outlined before you confirm.',
  },
  {
    icon: CarFront,
    title: 'Modern tourist-permit fleet',
    desc: 'Regularly serviced sedans, hybrid MPVs, Maharaja vans, and luxury coaches with daily cleaning and bottled water.',
  },
  {
    icon: Clock,
    title: '24/7 Jaipur dispatch support',
    desc: 'Real-time flight tracking and a standby coordinator reachable anytime by phone or WhatsApp throughout your journey.',
  },
] as const

export default function CarRentalPage() {
  const zones = getZones({ includeStates: true })
  const cars = getCarRentals()

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        <PageHero
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Car Rental' },
          ]}
          eyebrow={`${cars.length} vehicle classes · pan-India chauffeur fleet`}
          showEyebrowLine
          title={
            <>
              Private roads,{' '}
              <em className="font-normal text-accent">unhurried pace.</em>
            </>
          }
          description="Hire a spotless, air-conditioned car with an experienced driver — for Golden Triangle tours, airport transfers, family Rajasthan loops, or destination weddings."
          rightSlot={
            <div className="grid grid-cols-3 divide-x divide-white/15 border border-white/15 bg-brand-950/45 backdrop-blur-md">
              <div className="p-4 sm:p-5">
                <p className="font-serif text-3xl text-white sm:text-4xl">
                  {cars.length}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-brand-200">
                  Classes
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="font-serif text-3xl text-white sm:text-4xl">
                  1–40
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-brand-200">
                  Seats
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="font-serif text-3xl text-white sm:text-4xl">
                  24/7
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-brand-200">
                  Support
                </p>
              </div>
            </div>
          }
        />

        {/* Fleet Catalog */}
        <section className="mx-auto container px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
          <SectionHeading
            eyebrow="Our private fleet"
            title={
              <>
                Choose the car that fits{' '}
                <em className="font-normal text-brand-600">your route.</em>
              </>
            }
            description="Open any vehicle to view full seating specs, inclusions, ideal routes, and send your pickup date & route requirement directly."
          />

          <div className="mt-10">
            <CarRentalCatalog cars={cars} />
          </div>
        </section>

        {/* Service Promises */}
        <section className="border-y border-border bg-surface px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
          <div className="mx-auto container">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                Why travel with our drivers
              </p>
              <h2 className="font-serif text-4xl tracking-[-0.03em] text-foreground sm:text-5xl">
                More than a transfer —{' '}
                <em className="font-normal text-brand-600">calm on every mile.</em>
              </h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROMISES.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="border border-border bg-card p-6">
                    <span className="grid size-11 place-items-center rounded-full bg-surface text-brand-600">
                      <Icon className="size-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-5 font-serif text-2xl leading-snug text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-6 text-muted-foreground sm:text-[13px]">
                      {item.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <ContactBanner
          eyebrow="Need multiple vehicles?"
          title="Planning a wedding or"
          emphasis="group fleet?"
          description="Share your guest list, venue dates, and arrival schedule — our Jaipur dispatch team coordinates multi-car, Maharaja van, and coach fleets seamlessly."
          ctaLabel="Plan a fleet"
          href="/contact?destination=Wedding%20%2F%20Group%20Car%20Fleet"
        />
      </main>
      <SiteFooter />
    </>
  )
}
