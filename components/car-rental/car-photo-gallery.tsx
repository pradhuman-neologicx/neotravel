'use client'

import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import type { CarGalleryImage } from '@/types/travel'
import { cn } from '@/lib/utils'

interface CarPhotoGalleryProps {
  vehicleName: string
  images: CarGalleryImage[]
}

export function CarPhotoGallery({ vehicleName, images }: CarPhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const total = images.length
  const current = images[activeIndex] ?? images[0]

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  useEffect(() => {
    if (!lightboxOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false)
      if (event.key === 'ArrowRight') goNext()
      if (event.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen, goNext, goPrev])

  if (!current) return null

  return (
    <div id="gallery" className="scroll-mt-32">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
            Visual tour
          </p>
          <h2 className="mt-1.5 font-serif text-3xl tracking-[-0.025em] text-foreground sm:text-4xl">
            Multi-Angle Photo Gallery.
          </h2>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {current.label}
        </span>
      </div>

      {/* Main Viewer */}
      <div className="group relative aspect-[16/10] w-full overflow-hidden border border-border bg-brand-950">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover transition duration-500 ease-out"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-brand-950/15"
        />

        {/* Top Bar */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/35 bg-brand-950/50 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
            {current.label}
          </span>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open fullscreen gallery"
            className="grid size-9 place-items-center rounded-full border border-white/35 bg-brand-950/50 text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-brand-950"
          >
            <Expand className="size-4" />
          </button>
        </div>

        {/* Prev / Next Controls */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous vehicle photo"
              className="absolute left-4 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-brand-950/45 text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-brand-950"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next vehicle photo"
              className="absolute right-4 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-brand-950/45 text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-brand-950"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}

        {/* Caption Bar */}
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
          <p className="max-w-lg text-xs leading-5 text-white/90 drop-shadow-sm">
            {current.alt}
          </p>
        </div>
      </div>

      {/* Angle Thumbnails */}
      <div className="mt-3 grid grid-cols-4 gap-2.5 sm:gap-3">
        {images.map((img, idx) => {
          const active = idx === activeIndex
          return (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${img.label} photo`}
              aria-pressed={active}
              className={cn(
                'group relative aspect-[16/10] w-full overflow-hidden border bg-muted text-left transition focus-visible:outline-offset-2',
                active
                  ? 'border-brand-600 ring-2 ring-brand-600/35'
                  : 'border-border opacity-75 hover:opacity-100 hover:border-brand-400'
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 25vw, 15vw"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-transparent to-transparent"
              />
              <span className="absolute bottom-1.5 left-2 right-2 truncate text-[9px] font-medium uppercase tracking-[0.12em] text-white sm:text-[10px]">
                {img.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${vehicleName} photo lightbox`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-950/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            className="relative flex w-full max-w-5xl flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  {current.label} · {activeIndex + 1} / {total}
                </p>
                <p className="font-serif text-2xl">{vehicleName}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen gallery"
                className="grid size-10 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-brand-950"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-black">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="95vw"
                className="object-contain"
              />
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-brand-950/60 text-white transition hover:bg-white hover:text-brand-950"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-brand-950/60 text-white transition hover:bg-white hover:text-brand-950"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>

            <p className="text-center text-xs text-white/75">{current.alt}</p>
          </div>
        </div>
      )}
    </div>
  )
}
