'use client'

import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import type { CarFaq } from '@/types/travel'
import { cn } from '@/lib/utils'

interface CarFaqsProps {
  faqs: CarFaq[]
}

export function CarFaqs({ faqs }: CarFaqsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div id="faqs" className="scroll-mt-32 border-t border-border pt-12">
      <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
        Good to know
      </p>
      <h2 className="font-serif text-3xl tracking-[-0.025em] text-foreground sm:text-4xl">
        Rental FAQs.
      </h2>

      <div className="mt-6 flex flex-col divide-y divide-border border-y border-border">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx
          return (
            <div key={faq.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left transition hover:text-brand-600"
              >
                <span className="font-serif text-xl leading-snug text-foreground sm:text-[22px]">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    'size-4 shrink-0 text-brand-600 transition-transform duration-200',
                    isOpen && 'rotate-180'
                  )}
                />
              </button>
              {isOpen && (
                <p className="pb-5 pr-8 text-sm leading-7 text-muted-foreground">
                  {faq.answer}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
