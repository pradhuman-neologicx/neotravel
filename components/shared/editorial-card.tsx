import Image from 'next/image'
import Link from 'next/link'
import { MoveUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EditorialCardProps {
  href: string
  image: string
  imageAlt: string
  badge?: string
  eyebrow: string
  meta?: string
  title: string
  description?: string
  priority?: boolean
  className?: string
  sizes?: string
}

/**
 * Signature portrait editorial card used consistently across
 * Zones, States, Cities, and Journeys.
 */
export function EditorialCard({
  href,
  image,
  imageAlt,
  badge,
  eyebrow,
  meta,
  title,
  description,
  priority = false,
  className,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
}: EditorialCardProps) {
  return (
    <article className={cn('group flex flex-col', className)}>
      <Link href={href} className="block focus-visible:outline-offset-4">
        <div className="relative aspect-[0.84] w-full overflow-hidden bg-muted">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-brand-950/5 to-brand-950/20 transition duration-500 group-hover:from-brand-950/70" />
          {badge && (
            <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-brand-950/25 px-3.5 py-2 text-[9px] font-medium uppercase tracking-[0.15em] text-white backdrop-blur-md">
              {badge}
            </span>
          )}
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full border border-white/60 bg-brand-950/15 text-white backdrop-blur-sm transition duration-300 group-hover:scale-105 group-hover:border-white group-hover:bg-white group-hover:text-brand-950"
          >
            <MoveUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-3 pt-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {eyebrow}
          </p>
          {meta && (
            <span className="shrink-0 text-[10px] tracking-wide text-muted-foreground">
              {meta}
            </span>
          )}
        </div>

        <h3 className="mt-2 font-serif text-[26px] leading-[1.15] tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand-600 sm:text-[29px]">
          {title}
        </h3>

        {description && (
          <p className="mt-2.5 line-clamp-2 max-w-sm text-xs leading-6 text-muted-foreground sm:text-[13px]">
            {description}
          </p>
        )}
      </Link>
    </article>
  )
}
