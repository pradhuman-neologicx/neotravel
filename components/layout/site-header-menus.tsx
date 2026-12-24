'use client'

import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import type { EnrichedZone } from '@/types/travel'
import { cn } from '@/lib/utils'

interface HeaderDestinationsMegaMenuProps {
  open: boolean
  zones: EnrichedZone[]
}

export function HeaderDestinationsMegaMenu({
  open,
  zones,
}: HeaderDestinationsMegaMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full hidden border-b border-brand-200 bg-card/98 text-foreground shadow-xl backdrop-blur-lg lg:block"
        >
          <div className="mx-auto container px-14 py-9">
            <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                  Explore India by Zone &amp; State
                </p>
              </div>
              <Link
                href="/destinations"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-950 transition hover:text-brand-600"
              >
                View all destinations
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-8">
              {zones.map((zone) => (
                <div key={zone.slug} className="flex flex-col">
                  <Link
                    href={zone.href}
                    className="group mb-3 flex items-baseline justify-between border-b border-border/70 pb-2.5"
                  >
                    <span className="font-serif text-xl tracking-[-0.015em] text-brand-950 transition group-hover:text-brand-600">
                      {zone.name}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {zone.cityCount} places
                    </span>
                  </Link>
                  <ul className="flex flex-col gap-2">
                    {(zone.states ?? []).map((state) => (
                      <li key={state.slug}>
                        <Link
                          href={state.href}
                          className="flex items-center justify-between text-xs text-brand-800 transition hover:translate-x-0.5 hover:text-brand-950"
                        >
                          <span>{state.name}</span>
                          <span className="text-[10px] text-brand-600/70">
                            {state.cityCount}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

interface HeaderPackagesMegaMenuProps {
  open: boolean
}

const PACKAGE_COLLECTIONS = [
  { slug: 'golden-triangle-tours', name: 'Golden Triangle Tours', eyebrow: 'Delhi · Agra · Jaipur', meta: '13 routes · 6–11 nights' },
  { slug: 'rajasthan-tours', name: 'Rajasthan Tours', eyebrow: 'Palaces & Desert Roads', meta: '7 routes · 10–19 nights' },
  { slug: 'wildlife-tours', name: 'Indian Wildlife Tours', eyebrow: 'Tigers & Sanctuaries', meta: '5 routes · 12–27 nights' },
  { slug: 'kerala-tours', name: 'Kerala Tours', eyebrow: 'Backwaters & Tea Hills', meta: '2 routes · 9–12 nights' },
  { slug: 'gujarat-tours', name: 'Gujarat Tours', eyebrow: 'Kutch · Craft · Festivals', meta: '4 routes · 5–7 nights' },
  { slug: 'south-india-tours', name: 'South India Tours', eyebrow: 'Temples & Coastlines', meta: '2 routes · 15–19 nights' },
  { slug: 'orissa-tours', name: 'Odisha & Tribal Tours', eyebrow: 'Temples & Eastern Ghats', meta: 'Custom on request' },
  { slug: 'north-india-tours', name: 'North India Tours', eyebrow: 'Ghats & Himalayas', meta: 'Custom on request' },
  { slug: 'yoga-tours', name: 'Yoga & Ayurveda Tours', eyebrow: 'Rishikesh · Mysore · Kerala', meta: 'Custom on request' },
] as const

export function HeaderPackagesMegaMenu({ open }: HeaderPackagesMegaMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full hidden border-b border-brand-200 bg-card/98 text-foreground shadow-xl backdrop-blur-lg lg:block"
        >
          <div className="mx-auto container px-14 py-9">
            <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                33 Private Tour Packages Across 9 Collections
              </p>
              <Link
                href="/packages"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-950 transition hover:text-brand-600"
              >
                Explore all packages
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-x-8 gap-y-5">
              {PACKAGE_COLLECTIONS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/packages/${item.slug}`}
                  className="group flex flex-col border-b border-border/70 pb-3 transition hover:border-brand-600"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif text-xl tracking-[-0.015em] text-brand-950 transition group-hover:text-brand-600">
                      {item.name}
                    </span>
                    <ArrowUpRight className="size-3.5 shrink-0 text-brand-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600" />
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                    <span>{item.eyebrow}</span>
                    <span className="font-mono text-[10px] text-brand-600">
                      {item.meta}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

interface HeaderMobileDrawerProps {
  open: boolean
  zones: EnrichedZone[]
}

export function HeaderMobileDrawer({ open, zones }: HeaderMobileDrawerProps) {
  const [expandedZone, setExpandedZone] = useState<string | null>(zones[0]?.slug ?? null)

  return (
    <AnimatePresence>
      {open && (
        <m.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mx-4 mb-4 max-h-[80vh] overflow-y-auto rounded-2xl border border-brand-200 bg-brand-950 p-6 text-white shadow-2xl lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex items-center justify-between">
                <Link href="/destinations" className="text-sm font-medium text-white">
                  Destinations
                </Link>
                <Link href="/destinations" className="text-[11px] text-accent">
                  All zones ↗
                </Link>
              </div>
              <div className="mt-3 flex flex-col divide-y divide-white/10 border-t border-white/10">
                {zones.map((zone) => {
                  const isExpanded = expandedZone === zone.slug
                  return (
                    <div key={zone.slug} className="py-2.5">
                      <div className="flex items-center justify-between">
                        <Link href={zone.href} className="text-xs font-medium text-white/90">
                          {zone.name}
                        </Link>
                        <button
                          type="button"
                          aria-label={`Toggle ${zone.name} states`}
                          onClick={() => setExpandedZone(isExpanded ? null : zone.slug)}
                          className="p-1 text-white/65"
                        >
                          <ChevronDown
                            className={cn(
                              'size-3.5 transition-transform',
                              isExpanded && 'rotate-180'
                            )}
                          />
                        </button>
                      </div>
                      {isExpanded && (
                        <div className="mt-2 flex flex-wrap gap-1.5 pl-1">
                          {(zone.states ?? []).map((state) => (
                            <Link
                              key={state.slug}
                              href={state.href}
                              className="rounded-full border border-white/20 px-3 py-1 text-[11px] text-brand-200"
                            >
                              {state.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="flex items-center justify-between">
                <Link href="/packages" className="text-sm font-medium text-white">
                  Packages
                </Link>
                <Link href="/packages" className="text-[11px] text-accent">
                  All 33 ↗
                </Link>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {PACKAGE_COLLECTIONS.map((col) => (
                  <Link
                    key={col.slug}
                    href={`/packages/${col.slug}`}
                    className="rounded-full border border-white/20 px-3 py-1 text-[11px] text-brand-200"
                  >
                    {col.name.replace(' Tours', '')}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/car-rental" className="text-sm text-white/90">
              Car Rental
            </Link>
            <Link href="/journeys" className="text-sm text-white/90">
              All Itineraries
            </Link>
            <Link href="/about" className="text-sm text-white/90">
              About
            </Link>
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-medium text-brand-950"
            >
              Plan your journey
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </m.nav>
      )}
    </AnimatePresence>
  )
}
