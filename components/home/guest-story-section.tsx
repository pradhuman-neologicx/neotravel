import { Star } from 'lucide-react'
import type { Testimonial } from '@/types/travel'

interface GuestStorySectionProps {
  testimonials: Testimonial[]
}

export function GuestStorySection({ testimonials }: GuestStorySectionProps) {
  const lead = testimonials[0]
  const others = testimonials.slice(1)

  if (!lead) return null

  return (
    <section
      id="stories"
      className="mx-auto container px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32"
    >
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              <span className="h-px w-8 bg-accent" />
              Notes from the road
            </p>
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[1.02] tracking-[-0.04em]">
              The kind of trip
              <br />
              that <em className="font-normal text-brand-600">stays with you.</em>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-6 text-muted-foreground sm:text-sm sm:leading-7">
            A few words from people who came as travellers and left with a little
            more India in their hearts.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="relative bg-surface p-7 sm:p-12 lg:p-14">
            <span className="font-serif text-6xl leading-none text-accent">&ldquo;</span>
            <blockquote className="-mt-2 font-serif text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.28] tracking-[-0.025em] text-foreground">
              {lead.quote}
            </blockquote>
            <div className="mt-9 flex items-center justify-between border-t border-border pt-5">
              <div>
                <p className="text-xs font-medium text-foreground">{lead.author}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{lead.journey}</p>
              </div>
              <div className="flex gap-1" aria-label={`${lead.rating} out of 5 stars`}>
                {Array.from({ length: lead.rating }, (_, idx) => (
                  <Star key={idx} className="size-3.5 fill-accent text-accent" />
                ))}
              </div>
            </div>
            <span className="absolute right-6 top-6 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              Guest note · {lead.year}
            </span>
          </div>

          {others.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2">
              {others.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between border border-border bg-card p-6 sm:p-7"
                >
                  <p className="font-serif text-xl leading-[1.35] text-foreground">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4 text-[11px]">
                    <span className="font-medium text-foreground">{item.author}</span>
                    <span className="text-muted-foreground">{item.year}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
