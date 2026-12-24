import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { SITE } from '@/lib/site'

export interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  inverted?: boolean
}

export function Breadcrumbs({ items, inverted = false }: BreadcrumbsProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE.url}${item.href}` } : {}),
    })),
  }

  const safeJsonLd = JSON.stringify(jsonLd)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd }}
      />
      <nav
        aria-label="Breadcrumb"
        className={`flex flex-wrap items-center gap-1.5 text-[11px] tracking-wide ${
          inverted ? 'text-white/70' : 'text-muted-foreground'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <span key={item.href ? `${item.href}:${item.label}` : item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="size-3 opacity-55" aria-hidden="true" />}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={
                    inverted
                      ? 'transition hover:text-white'
                      : 'transition hover:text-brand-950'
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={inverted ? 'font-medium text-white' : 'font-medium text-brand-950'}
                >
                  {item.label}
                </span>
              )}
            </span>
          )
        })}
      </nav>
    </>
  )
}
