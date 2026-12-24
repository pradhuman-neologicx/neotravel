import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  inverted?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  inverted = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col justify-between gap-7 lg:flex-row lg:items-end',
        className
      )}
    >
      <div className="max-w-2xl">
        <p
          className={cn(
            'mb-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em]',
            inverted ? 'text-white/70' : 'text-muted-foreground'
          )}
        >
          <span className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
        <h2
          className={cn(
            'font-serif text-[clamp(2.6rem,5.2vw,5.1rem)] leading-[0.98] tracking-[-0.04em] text-balance',
            inverted ? 'text-white' : 'text-foreground'
          )}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={cn(
            'max-w-md text-sm leading-7',
            inverted ? 'text-white/70' : 'text-muted-foreground'
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
