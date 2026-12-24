import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Headphones,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { ContactBanner } from '@/components/shared/contact-banner'
import { PageHero } from '@/components/shared/page-hero'
import { WhatsAppIcon } from '@/components/shared/whatsapp-icon'
import { getCatalogCounts, getZones } from '@/lib/db'
import { canonicalUrl, SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About India Karni',
  description:
    'Meet the Jaipur-based team behind India Karni. Since 2005, we have created thoughtful private journeys across India shaped by local knowledge.',
  alternates: { canonical: canonicalUrl('/about') },
}

const PRINCIPLES = [
  {
    number: '01',
    icon: HeartHandshake,
    title: 'Rooted in real relationships',
    description:
      'Every haveli host, naturalist, artisan studio, and driver in our network is someone we know personally and have worked alongside for years.',
  },
  {
    number: '02',
    icon: Compass,
    title: 'Unhurried by design',
    description:
      'We build breathing room between landmarks — leaving space for quiet sunrise walks, roadside chai stops, and lingering meals.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Complete transparency',
    description:
      'Every private route and chauffeured vehicle quote outlines taxes, stays, permits, and driver allowances upfront with zero hidden fees.',
  },
  {
    number: '04',
    icon: Headphones,
    title: 'Present on every mile',
    description:
      'No automated call centres. Our Jaipur desk stays reachable day and night by phone or WhatsApp from touchdown to final departure.',
  },
] as const

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'First conversation',
    detail:
      'Tell us your rough dates, interests, and pace — whether you dream of forts, backwaters, wildlife, or quiet mountain towns.',
  },
  {
    step: '02',
    title: 'Bespoke route design',
    detail:
      'Our Jaipur planners draft a tailored itinerary pairing boutique stays, scenic drives, and private local hosts.',
  },
  {
    step: '03',
    title: 'Seamless private travel',
    detail:
      'Arrive to a dedicated English-speaking chauffeur, curated guides, pre-arranged permits, and 24/7 concierge care.',
  },
  {
    step: '04',
    title: 'Memories that linger',
    detail:
      'Travel light and present, returning home with genuine connections rather than a hurried checklist of monuments.',
  },
] as const

const ZONE_VISUALS = [
  {
    slug: 'north-india',
    label: 'North India',
    caption: 'Forts, ghats & Himalayas',
    image: '/images/rajasthan-hero.png',
    alt: 'Sandstone fort city in North India illuminated at dusk',
  },
  {
    slug: 'west-india',
    label: 'West India',
    caption: 'Salt flats & living craft',
    image: '/images/rann-of-kutch.jpg',
    alt: 'White salt horizon of the Rann of Kutch in Gujarat',
  },
  {
    slug: 'south-india',
    label: 'South India',
    caption: 'Backwaters & temple towns',
    image: '/images/kerala-backwaters.jpg',
    alt: 'Traditional wooden houseboat on calm Kerala backwaters',
  },
  {
    slug: 'east-india',
    label: 'East & Northeast',
    caption: 'Monasteries & tea ridges',
    image: '/images/sikkim-himalayas.jpg',
    alt: 'Misty whitewashed Himalayan monastery in Sikkim',
  },
] as const

export default function AboutPage() {
  const zones = getZones({ includeStates: true })
  const counts = getCatalogCounts()

  const stats = [
    { label: 'Years crafting journeys', value: '20+' },
    { label: 'Indian zones', value: String(counts.zones) },
    { label: 'States & regions', value: String(counts.states) },
    { label: 'Curated places', value: String(counts.cities) },
    { label: 'Private packages', value: String(counts.journeys) },
    { label: 'Vehicle classes', value: String(counts.cars) },
  ]

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        <PageHero
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
          eyebrow={`About ${SITE.name} · Since ${SITE.founded}`}
          showEyebrowLine
          title={
            <>
              We believe the best way to know India is to{' '}
              <em className="font-normal text-accent">meet it.</em>
            </>
          }
          description="We're a Jaipur-based travel house crafting thoughtful private journeys across India — shaped by local hosts, unhurried schedules, and the people who make every place feel alive."
          rightSlot={
            <div className="hidden border border-white/15 bg-brand-950/45 p-6 backdrop-blur-md lg:block">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
                Our home base
              </p>
              <p className="mt-2 font-serif text-3xl text-white">
                Jaipur, Rajasthan
              </p>
              <p className="mt-2 text-xs leading-6 text-white/75">
                Family-rooted local travel planning across North, West, South,
                and East India since {SITE.founded}.
              </p>
            </div>
          }
        />

        {/* Editorial Stats Band */}
        <section className="border-b border-border bg-surface px-5 py-12 sm:px-8 lg:px-14">
          <div className="mx-auto grid container grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-4xl tracking-[-0.02em] text-brand-950 sm:text-[44px]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Story — Asymmetric Editorial Photo Spread */}
        <section className="mx-auto grid container items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20 lg:px-14">
          {/* Staggered Dual Image Collage */}
          <div className="relative pb-12 sm:pb-16">
            <div className="relative aspect-[4/5] w-[84%] overflow-hidden bg-muted shadow-xl">
              <Image
                src="/images/intro-left-india.jpg"
                alt="Travellers strolling through a historic sandstone archway in Jaipur"
                fill
                sizes="(max-width: 1024px) 84vw, 40vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/30 via-transparent to-transparent"
              />
            </div>

            <div className="absolute bottom-0 right-0 w-[52%] overflow-hidden border-[6px] border-background bg-muted shadow-2xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/thar-desert-jaisalmer.jpg"
                  alt="Golden sand dunes of the Thar Desert near Jaisalmer"
                  fill
                  sizes="(max-width: 1024px) 52vw, 24vw"
                  className="object-cover"
                />
              </div>
            </div>

            <p className="mt-4 max-w-[44%] text-[11px] leading-5 text-muted-foreground">
              From morning walks in Jaipur’s old quarter to quiet desert camps in
              western Rajasthan.
            </p>
          </div>

          {/* Story Copy */}
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
              <span aria-hidden="true" className="h-px w-8 bg-brand-600" />
              Our story
            </p>
            <h2 className="font-serif text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.04] tracking-[-0.03em] text-foreground">
              Thoughtful by design.
              <br />
              <em className="font-normal text-brand-600">Personal by nature.</em>
            </h2>

            <div className="mt-7 flex flex-col gap-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              <p>
                {SITE.name} began in Jaipur with a simple conviction: a journey
                through India should feel like it belongs to you — never a rigid
                group bus, never a race between monuments, and never a brochure
                template copied for the next guest.
              </p>
              <p>
                Over two decades on the road, we have built deep friendships
                across North, West, South, and East India: heritage haveli
                families, private naturalists in Ranthambore and Kanha,
                backwater captains in Kerala, textile artisans in Kutch, and
                seasoned chauffeurs who know every ridge and tea stall.
              </p>
              <p>
                When you plan with us, every leg is shaped around the season,
                your curiosity, and the rhythm that leaves room for unexpected
                beauty.
              </p>
            </div>

            <blockquote className="mt-8 border-l-2 border-brand-400 pl-6">
              <p className="font-serif text-2xl italic leading-snug text-brand-950 sm:text-[26px]">
                &ldquo;We don&apos;t just arrange where you sleep and drive — we
                open doors to the India we love sharing with friends.&rdquo;
              </p>
              <footer className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-brand-600">
                The {SITE.name} Planning Desk · Jaipur
              </footer>
            </blockquote>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="/packages"
                className="group inline-flex items-center gap-2.5 rounded-full bg-brand-950 px-7 py-3.5 text-xs font-medium tracking-wide text-brand-50 transition hover:bg-brand-800"
              >
                Explore packages
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="/car-rental"
                className="inline-flex items-center gap-1.5 border-b border-brand-950/30 pb-1.5 text-xs font-medium text-brand-950 transition hover:border-brand-600 hover:text-brand-600"
              >
                Meet our chauffeur fleet
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Deep Blue Philosophy Band */}
        <section className="bg-brand-950 px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-14">
          <div className="mx-auto container">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
                  What guides us
                </p>
                <h2 className="font-serif text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.02] tracking-[-0.035em]">
                  Four principles on{' '}
                  <em className="font-normal text-brand-200">every mile.</em>
                </h2>
              </div>
              <p className="max-w-sm text-xs leading-6 text-white/70 sm:text-sm sm:leading-7">
                The standards we hold whether crafting a 6-night Golden Triangle
                or a three-week cross-country expedition.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.number}
                    className="flex flex-col justify-between border border-white/15 bg-white/[0.04] p-7 transition hover:border-accent/60 hover:bg-white/[0.07]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs tracking-[0.14em] text-accent">
                          {item.number}
                        </span>
                        <Icon className="size-5 text-brand-200" strokeWidth={1.6} />
                      </div>
                      <h3 className="mt-7 font-serif text-2xl leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-xs leading-6 text-white/72 sm:text-[13px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* How a Journey Comes Together */}
        <section className="border-b border-border bg-surface px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
          <div className="mx-auto container">
            <div className="mb-14 max-w-2xl">
              <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                How we work
              </p>
              <h2 className="font-serif text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.04] tracking-[-0.03em] text-foreground">
                From first note to{' '}
                <em className="font-normal text-brand-600">open road.</em>
              </h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative border-t border-brand-950/25 pt-6"
                >
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-brand-600">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl text-foreground sm:text-[26px]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs leading-6 text-muted-foreground sm:text-[13px]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Across Four Corners of India */}
        <section className="mx-auto container px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                Where we operate
              </p>
              <h2 className="font-serif text-4xl tracking-[-0.03em] text-foreground sm:text-5xl">
                One home base.{' '}
                <em className="font-normal text-brand-600">Four Indias.</em>
              </h2>
            </div>
            <Link
              href="/destinations"
              className="group inline-flex items-center gap-2 border-b border-brand-950/30 pb-2 text-xs font-medium text-brand-950 transition hover:border-brand-600 hover:text-brand-600"
            >
              Browse all destinations
              <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ZONE_VISUALS.map((zone) => (
              <Link
                key={zone.slug}
                href={`/destinations/${zone.slug}`}
                className="group relative flex aspect-[0.82] flex-col justify-end overflow-hidden bg-brand-950 p-6 text-white"
              >
                <Image
                  src={zone.image}
                  alt={zone.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/88 via-brand-950/20 to-transparent" />
                <div className="relative">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-accent">
                    {zone.caption}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <h3 className="font-serif text-3xl leading-none">
                      {zone.label}
                    </h3>
                    <ArrowUpRight className="size-4 shrink-0 text-white/80 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Jaipur Office & Direct Connect Card */}
        <section className="mx-auto container px-5 pb-20 sm:px-8 sm:pb-28 lg:px-14">
          <div className="grid overflow-hidden border border-border bg-card lg:grid-cols-[0.95fr_1.05fr]">
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-14">
              <div>
                <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                  Direct from Jaipur
                </p>
                <h2 className="font-serif text-4xl leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl">
                  Real planners,{' '}
                  <em className="font-normal text-brand-600">never a script.</em>
                </h2>
                <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                  Write to us directly or stop by our office when you&apos;re in
                  Jaipur. We reply personally to every inquiry within 24 hours.
                </p>

                <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 text-sm text-foreground">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-full bg-surface text-brand-600">
                      <MapPin className="size-4" />
                    </span>
                    <span>{SITE.location}</span>
                  </div>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="flex items-center gap-3 transition hover:text-brand-600"
                  >
                    <span className="grid size-9 place-items-center rounded-full bg-surface text-brand-600">
                      <Mail className="size-4" />
                    </span>
                    <span>{SITE.email}</span>
                  </a>
                  <a
                    href={`tel:${SITE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 transition hover:text-brand-600"
                  >
                    <span className="grid size-9 place-items-center rounded-full bg-surface text-brand-600">
                      <Phone className="size-4" />
                    </span>
                    <span>{SITE.phone}</span>
                  </a>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-6 py-3.5 text-xs font-medium text-brand-50 transition hover:bg-brand-800"
                >
                  Start planning
                  <ArrowUpRight className="size-4" />
                </Link>
                <a
                  href={`${SITE.whatsapp}?text=${encodeURIComponent(`Hi ${SITE.name}, I'd love to plan a private journey in India.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3.5 text-xs font-medium text-brand-950 transition hover:border-brand-600"
                >
                  <WhatsAppIcon className="size-4 text-[#25D366]" />
                  WhatsApp us
                </a>
              </div>
            </div>

            <div className="relative min-h-[340px] overflow-hidden bg-muted lg:min-h-full">
              <Image
                src="/images/intro-right-india.jpg"
                alt="Scenic winding road through the Indian Himalayas"
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/75 via-brand-950/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  Across India since {SITE.founded}
                </p>
                <p className="mt-2 max-w-md font-serif text-2xl leading-snug sm:text-3xl">
                  Two decades of trusted roads, private hosts, and unforgettable
                  mornings.
                </p>
              </div>
            </div>
          </div>
        </section>

        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  )
}
