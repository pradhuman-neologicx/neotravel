'use client'

import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, Briefcase, ShieldCheck, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { CarCategory, CarRental } from '@/types/travel'
import { cn } from '@/lib/utils'

interface CarCardProps {
  car: CarRental
  priority?: boolean
}

export function CarCard({ car, priority = false }: CarCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-border bg-card transition duration-300 hover:border-brand-400 hover:shadow-[0_18px_45px_-28px_rgba(11,42,61,0.35)]">
      <Link href={`/car-rental/${car.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          <Image
            src={car.image}
            alt={car.imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-brand-950/10 to-brand-950/15" />

          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/35 bg-brand-950/45 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
              {car.badge}
            </span>
            <span className="rounded-full bg-white/95 px-3 py-1.5 font-mono text-[10px] font-medium text-brand-950 shadow-sm">
              {car.category}
            </span>
          </div>

          <div className="absolute inset-x-4 bottom-3.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white/95">
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-3.5 text-accent" />
              {car.passengers}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="size-3.5 text-accent" />
              {car.luggage}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-brand-600">
            {car.modelHint}
          </p>

          <h3 className="mt-2 font-serif text-[26px] leading-[1.12] tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand-600">
            {car.name}
          </h3>

          <p className="mt-2.5 line-clamp-2 text-xs leading-6 text-muted-foreground sm:text-[13px]">
            {car.tagline}
          </p>

          <div className="mt-4 flex items-center gap-2 text-[11px] text-brand-800">
            <ShieldCheck className="size-3.5 shrink-0 text-brand-600" />
            <span className="truncate">{car.driverIncluded}</span>
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-border/80 pt-4 text-xs font-medium text-brand-950">
            <span className="text-[11px] font-normal text-muted-foreground">
              Custom quote on request
            </span>
            <span className="inline-flex items-center gap-1.5 transition group-hover:text-brand-600">
              View details &amp; book
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}

const CATEGORIES: Array<{ id: CarCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All vehicles' },
  { id: 'Sedan', label: 'Sedans' },
  { id: 'SUV & MPV', label: 'SUV & MPV' },
  { id: 'Luxury', label: 'Luxury SUV' },
  { id: 'Tempo Traveller', label: 'Tempo Traveller' },
  { id: 'Coach', label: 'Luxury Coach' },
]

interface CarRentalCatalogProps {
  cars: CarRental[]
}

export function CarRentalCatalog({ cars }: CarRentalCatalogProps) {
  const [selected, setSelected] = useState<CarCategory | 'all'>('all')

  const filtered = useMemo(
    () =>
      selected === 'all' ? cars : cars.filter((car) => car.category === selected),
    [cars, selected]
  )

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter fleet by vehicle category"
        className="mb-10 flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((cat) => {
          const count =
            cat.id === 'all'
              ? cars.length
              : cars.filter((c) => c.category === cat.id).length
          const active = selected === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-[11px] font-medium tracking-wide transition',
                active
                  ? 'border-brand-950 bg-brand-950 text-brand-50'
                  : 'border-border bg-card text-brand-800 hover:border-brand-600 hover:text-brand-950'
              )}
            >
              {cat.label}
              <span
                className={cn(
                  'ml-1.5 font-mono text-[10px]',
                  active ? 'text-brand-200' : 'text-muted-foreground'
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <m.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        <AnimatePresence mode="popLayout">
          {filtered.map((car, idx) => (
            <m.div
              key={car.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{
                duration: 0.3,
                delay: Math.min(idx * 0.04, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <CarCard car={car} priority={idx < 3} />
            </m.div>
          ))}
        </AnimatePresence>
      </m.div>
    </div>
  )
}
