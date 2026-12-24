'use client'

import { useQuery } from '@tanstack/react-query'
import { Check, ChevronDown, Loader2, MapPin, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface IndianCityOption {
  value: string
  city: string
  state: string
}

interface IndianCitySelectProps {
  id?: string
  name?: string
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  variant?: 'light' | 'dark'
  error?: string
  className?: string
}

async function fetchIndianCities(q: string): Promise<IndianCityOption[]> {
  const res = await fetch(`/api/cities?q=${encodeURIComponent(q)}`)
  if (!res.ok) return []
  return res.json() as Promise<IndianCityOption[]>
}

/**
 * Searchable Indian City picker backed by `country-state-city` via `/api/cities`.
 * Zero heavy world-city dataset shipped to the browser bundle.
 */
export function IndianCitySelect({
  id,
  name,
  value,
  onValueChange,
  placeholder = 'Select pickup city',
  variant = 'light',
  error,
  className,
}: IndianCitySelectProps) {
  const isDark = variant === 'dark'
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query.trim()), 150)
    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    if (!open) return
    searchRef.current?.focus()
    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const { data: cities = [], isFetching } = useQuery({
    queryKey: ['indian-cities', debouncedQuery],
    queryFn: () => fetchIndianCities(debouncedQuery),
    enabled: open,
    staleTime: 1000 * 60 * 10,
  })

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      <button
        id={id}
        name={name}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={error ? true : undefined}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          'flex w-full items-center justify-between gap-2 border-b bg-transparent py-2.5 text-left text-xs font-normal transition focus:outline-none sm:text-sm',
          isDark
            ? 'border-white/25 text-white hover:border-white/55'
            : 'border-border text-foreground hover:border-brand-600',
          open && (isDark ? 'border-accent' : 'border-brand-600'),
          error && (isDark ? 'border-red-300' : 'border-red-600')
        )}
      >
        <span
          className={cn(
            'truncate',
            !value && (isDark ? 'text-white/45' : 'text-brand-800/45')
          )}
        >
          {value || placeholder}
        </span>
        <ChevronDown
          className={cn(
            'size-4 shrink-0 transition-transform duration-200',
            isDark ? 'text-accent' : 'text-brand-600',
            open && 'rotate-180'
          )}
          strokeWidth={1.8}
        />
      </button>

      {open && (
        <div
          className={cn(
            'absolute left-0 top-full z-50 mt-2 w-full min-w-[260px] overflow-hidden rounded-xl border shadow-[0_22px_50px_-16px_rgba(11,42,61,0.38)] backdrop-blur-md',
            isDark
              ? 'border-white/15 bg-brand-950/98 text-white'
              : 'border-brand-200 bg-card/98 text-foreground'
          )}
        >
          <div
            className={cn(
              'flex items-center gap-2 border-b px-3 py-2.5',
              isDark ? 'border-white/12' : 'border-border'
            )}
          >
            <Search
              className={cn(
                'size-3.5 shrink-0',
                isDark ? 'text-accent' : 'text-brand-600'
              )}
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any Indian city..."
              aria-label="Search Indian cities"
              className={cn(
                'w-full bg-transparent text-xs focus:outline-none',
                isDark
                  ? 'text-white placeholder:text-white/45'
                  : 'text-foreground placeholder:text-brand-800/50'
              )}
            />
            {isFetching && (
              <Loader2
                className={cn(
                  'size-3.5 shrink-0 animate-spin',
                  isDark ? 'text-accent' : 'text-brand-600'
                )}
              />
            )}
          </div>

          <ul
            role="listbox"
            className="flex max-h-60 flex-col gap-0.5 overflow-y-auto p-1.5"
          >
            {!debouncedQuery && (
              <li
                className={cn(
                  'px-3 pb-1 pt-1.5 text-[9px] font-medium uppercase tracking-[0.18em]',
                  isDark ? 'text-white/45' : 'text-muted-foreground'
                )}
              >
                Popular hubs · type to search all India
              </li>
            )}

            {cities.length === 0 && !isFetching ? (
              <li
                className={cn(
                  'px-3 py-5 text-center text-xs',
                  isDark ? 'text-white/55' : 'text-muted-foreground'
                )}
              >
                No city found for &ldquo;{debouncedQuery}&rdquo;
              </li>
            ) : (
              cities.map((item) => {
                const isSelected = value === item.value
                return (
                  <li key={item.value} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => {
                        onValueChange(item.value)
                        setQuery('')
                        setOpen(false)
                      }}
                      className={cn(
                        'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition',
                        isDark
                          ? isSelected
                            ? 'bg-white/14 text-white'
                            : 'text-white/85 hover:bg-white/10 hover:text-white'
                          : isSelected
                            ? 'bg-surface text-brand-950'
                            : 'text-brand-950 hover:bg-surface'
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <MapPin
                          className={cn(
                            'size-3.5 shrink-0 opacity-70',
                            isDark ? 'text-accent' : 'text-brand-600'
                          )}
                        />
                        <span className="min-w-0 truncate">
                          <span className="font-medium">{item.city}</span>
                          <span
                            className={cn(
                              'ml-1.5 text-[11px]',
                              isDark ? 'text-white/55' : 'text-muted-foreground'
                            )}
                          >
                            {item.state}
                          </span>
                        </span>
                      </span>
                      {isSelected && (
                        <Check
                          className={cn(
                            'size-3.5 shrink-0',
                            isDark ? 'text-accent' : 'text-brand-600'
                          )}
                        />
                      )}
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
