'use client'

import { cn } from '@/lib/utils'

interface FilterPillsProps {
  items: readonly string[]
  active: string
  onSelect: (value: string) => void
  ariaLabel: string
  className?: string
}

export function FilterPills({
  items,
  active,
  onSelect,
  ariaLabel,
  className,
}: FilterPillsProps) {
  return (
    <div
      className={cn('flex flex-wrap gap-2', className)}
      role="group"
      aria-label={ariaLabel}
    >
      {items.map((item) => {
        const isActive = active === item
        return (
          <button
            key={item}
            type="button"
            onClick={() => onSelect(item)}
            aria-pressed={isActive}
            className={cn(
              'rounded-full border px-4 py-2.5 text-[11px] font-medium tracking-wide transition duration-200',
              isActive
                ? 'border-brand-950 bg-brand-950 text-brand-50 shadow-sm'
                : 'border-border bg-transparent text-brand-800 hover:border-brand-600 hover:bg-brand-200/40 hover:text-brand-950'
            )}
          >
            {item}
          </button>
        )
      })}
    </div>
  )
}
