'use client'

import { useQuery } from '@tanstack/react-query'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, Compass, Loader2, Search, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useId, useState } from 'react'
import { fetchSearch } from '@/lib/api'

interface QuickSearchProps {
  open: boolean
  onClose: () => void
}

const SUGGESTIONS = ['Golden Triangle', 'Rajasthan', 'Wildlife', 'Kerala', 'Gujarat', 'South India', 'Yoga', 'Taj Mahal']

export function QuickSearch({ open, onClose }: QuickSearchProps) {
  const inputId = useId()
  const [rawQuery, setRawQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(rawQuery.trim()), 180)
    return () => clearTimeout(timer)
  }, [rawQuery])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const { data, isFetching } = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: () => fetchSearch(debouncedQuery),
    enabled: open && debouncedQuery.length >= 2,
  })

  const results = data?.results ?? []

  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-brand-950/65 px-4 pt-16 backdrop-blur-sm sm:pt-24"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search destinations and journeys"
        >
          <m.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-brand-200 bg-card text-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <Search className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
              <label htmlFor={inputId} className="sr-only">
                Search zones, states, cities or journeys
              </label>
              <input
                id={inputId}
                autoFocus
                type="search"
                value={rawQuery}
                onChange={(e) => setRawQuery(e.target.value)}
                placeholder="Search zones, states, cities or journeys..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-brand-800/55 focus:outline-none"
              />
              {isFetching && (
                <Loader2 className="size-4 shrink-0 animate-spin text-brand-600" aria-hidden="true" />
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-brand-800 transition hover:bg-muted hover:text-brand-950"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
              {debouncedQuery.length < 2 ? (
                <div>
                  <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    Popular searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setRawQuery(term)}
                        className="rounded-full border border-border px-3.5 py-2 text-xs text-brand-800 transition hover:border-brand-950 hover:bg-brand-950 hover:text-brand-50"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 && !isFetching ? (
                <div className="flex flex-col items-center gap-2 py-10 text-center">
                  <Compass className="size-6 text-brand-400" strokeWidth={1.5} />
                  <p className="text-sm text-foreground">No matches for &ldquo;{debouncedQuery}&rdquo;</p>
                  <p className="text-xs text-muted-foreground">
                    Try a zone like North India, a state like Gujarat, or a city like Jaipur.
                  </p>
                </div>
              ) : (
                <ul className="flex flex-col divide-y divide-border/70">
                  {results.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-center gap-4 rounded-xl p-2.5 transition hover:bg-surface"
                      >
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-xl leading-tight text-foreground group-hover:text-brand-600">
                            {item.title}
                          </p>
                          <p className="truncate text-[11px] text-muted-foreground">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="hidden rounded-full border border-border px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-brand-800 sm:inline">
                          {item.type}
                        </span>
                        <ArrowUpRight className="size-4 shrink-0 text-brand-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
