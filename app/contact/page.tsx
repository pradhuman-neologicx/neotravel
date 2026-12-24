import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { InquiryForm } from '@/components/contact/inquiry-form'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { PageHero } from '@/components/shared/page-hero'
import { getZones } from '@/lib/db'
import { canonicalUrl, SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Plan Your Journey',
  description:
    'Start a conversation with our Jaipur travel specialists to design a private journey across India tailored to your pace.',
  alternates: { canonical: canonicalUrl('/contact') },
}

type Props = {
  searchParams: Promise<{ destination?: string }>
}

export default async function ContactPage({ searchParams }: Props) {
  const { destination } = await searchParams
  const zones = getZones({ includeStates: true })

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        <PageHero
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Plan your journey' },
          ]}
          eyebrow="Start a conversation"
          title={
            <>
              Tell us what <em className="font-normal text-accent">moves you.</em>
            </>
          }
          description="Share your rough dates, places you're curious about, or just a feeling you'd like the trip to hold. Our Jaipur team replies personally within 24 hours."
        />

        <section className="mx-auto grid container gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-14">
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="font-serif text-3xl text-foreground">
                Direct from Jaipur.
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                No automated call centres. You&apos;ll speak directly with the
                specialists who know the roads, hosts, and seasons firsthand.
              </p>
            </div>

            <div className="flex flex-col gap-5 border-t border-border pt-6 text-sm text-foreground">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 transition hover:text-brand-600"
              >
                <span className="grid size-10 place-items-center rounded-full bg-surface text-brand-600">
                  <Mail className="size-4" />
                </span>
                <span>{SITE.email}</span>
              </a>
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-surface text-brand-600">
                  <Phone className="size-4" />
                </span>
                <span>{SITE.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-surface text-brand-600">
                  <MapPin className="size-4" />
                </span>
                <span>{SITE.location}</span>
              </div>
            </div>
          </div>

          <InquiryForm defaultDestination={destination ?? ''} />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
