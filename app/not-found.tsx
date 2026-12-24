import Link from 'next/link'
import { ArrowLeft, Compass } from 'lucide-react'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { getZones } from '@/lib/db'

export default function NotFound() {
  const zones = getZones({ includeStates: true })

  return (
    <>
      <SiteHeader zones={zones} />
      <main className="mx-auto flex min-h-[65vh] container flex-col items-center justify-center px-5 py-24 text-center sm:px-8 lg:px-14">
        <Compass className="size-10 text-brand-400" strokeWidth={1.2} />
        <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
          404 · Off the map
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.98] tracking-[-0.04em]">
          This road doesn&apos;t exist yet.
        </h1>
        <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
          Let&apos;s bring you back to our destinations atlas so you can keep
          exploring India by zone, state, or city.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-6 py-3.5 text-xs font-medium text-brand-50 transition hover:bg-brand-800"
          >
            Explore destinations
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-xs font-medium text-brand-950 transition hover:bg-surface"
          >
            <ArrowLeft className="size-3.5" />
            Back home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
