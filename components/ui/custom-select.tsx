'use client'

import { Select } from '@base-ui/react/select'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CustomSelectOption {
  value: string
  label: string
  description?: string
}

interface CustomSelectProps {
  id?: string
  name?: string
  value: string
  onValueChange: (value: string) => void
  options: readonly CustomSelectOption[]
  placeholder?: string
  variant?: 'light' | 'dark'
  error?: string
  ariaDescribedBy?: string
  className?: string
}

/**
 * Accessible, editorial custom dropdown powered by Base UI Select.
 * Replaces native browser `<select>` chrome across light and dark surfaces.
 */
export function CustomSelect({
  id,
  name,
  value,
  onValueChange,
  options,
  placeholder = 'Select an option',
  variant = 'light',
  error,
  ariaDescribedBy,
  className,
}: CustomSelectProps) {
  const isDark = variant === 'dark'
  const selected = options.find((opt) => opt.value === value)

  return (
    <Select.Root
      id={id}
      name={name}
      value={value}
      onValueChange={(nextValue) => {
        if (typeof nextValue === 'string') {
          onValueChange(nextValue)
        }
      }}
    >
      <Select.Trigger
        aria-invalid={error ? true : undefined}
        aria-describedby={ariaDescribedBy}
        className={cn(
          'group flex w-full items-center justify-between gap-3 border-b bg-transparent py-2.5 text-left text-sm font-normal transition focus:outline-none data-[popup-open]:border-brand-600',
          isDark
            ? 'border-white/25 text-white hover:border-white/55 data-[popup-open]:border-accent'
            : 'border-border text-foreground hover:border-brand-600',
          error && (isDark ? 'border-red-300' : 'border-red-600'),
          className
        )}
      >
        <Select.Value
          className={cn(
            'truncate',
            !selected && (isDark ? 'text-white/45' : 'text-brand-800/45')
          )}
        >
          {selected ? selected.label : placeholder}
        </Select.Value>
        <Select.Icon
          className={cn(
            'shrink-0 transition-transform duration-200 group-data-[popup-open]:rotate-180',
            isDark ? 'text-accent' : 'text-brand-600'
          )}
        >
          <ChevronDown className="size-4" strokeWidth={1.8} />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner
          sideOffset={8}
          align="start"
          alignItemWithTrigger={false}
          className="z-50 outline-none"
        >
          <Select.Popup
            className={cn(
              'min-w-[max(var(--anchor-width),230px)] max-w-[300px] overflow-hidden rounded-xl border p-1.5 shadow-[0_22px_50px_-16px_rgba(11,42,61,0.32)] backdrop-blur-md transition duration-150 ease-out data-[starting-style]:-translate-y-1 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0 data-[ending-style]:-translate-y-1 data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0',
              isDark
                ? 'border-white/15 bg-brand-950/98 text-white'
                : 'border-brand-200 bg-card/98 text-foreground'
            )}
          >
            <Select.List className="flex max-h-64 flex-col gap-0.5 overflow-y-auto outline-none">
              {options.map((opt) => (
                <Select.Item
                  key={opt.value}
                  value={opt.value}
                  className={cn(
                    'flex cursor-pointer items-start justify-between gap-3 rounded-lg px-3.5 py-2.5 text-sm outline-none transition',
                    isDark
                      ? 'text-white/85 data-[highlighted]:bg-white/10 data-[highlighted]:text-white data-[selected]:bg-white/12 data-[selected]:text-white'
                      : 'text-brand-950 data-[highlighted]:bg-surface data-[selected]:bg-surface/90 data-[selected]:text-brand-950'
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <Select.ItemText className="block font-medium leading-snug">
                      {opt.label}
                    </Select.ItemText>
                    {opt.description && (
                      <p
                        className={cn(
                          'mt-0.5 text-[11px] leading-4',
                          isDark ? 'text-white/60' : 'text-muted-foreground'
                        )}
                      >
                        {opt.description}
                      </p>
                    )}
                  </div>
                  <Select.ItemIndicator
                    className={cn(
                      'mt-0.5 shrink-0',
                      isDark ? 'text-accent' : 'text-brand-600'
                    )}
                  >
                    <Check className="size-4" strokeWidth={2.2} />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
