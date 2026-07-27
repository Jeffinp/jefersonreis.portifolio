'use client'

import React, { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import type { EmblaOptionsType } from 'embla-carousel'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Button } from './button'

interface CarouselProps {
  children: React.ReactNode
  options?: EmblaOptionsType
  showControls?: boolean
  showDots?: boolean
}

// How many slides ahead/behind the current one to fully render
const RENDER_WINDOW = 2

export function Carousel({
  children,
  options = { loop: true, align: 'start' },
  showControls = true,
  showDots = true,
}: CarouselProps) {
  const t = useTranslations('carousel')
  const slides = React.Children.toArray(children)
  const [emblaRef, emblaApi] = useEmblaCarousel(options)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index)
    },
    [emblaApi]
  )

  const syncState = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
    setScrollSnaps(emblaApi.scrollSnapList())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    syncState()
    emblaApi.on('select', syncState)
    emblaApi.on('reInit', syncState)
    return () => {
      emblaApi.off('select', syncState)
      emblaApi.off('reInit', syncState)
    }
  }, [emblaApi, syncState])

  // Check if a slide index is within the render window
  const isInWindow = (index: number) => {
    const total = slides.length
    if (total === 0) return false

    const diff = Math.abs(index - selectedIndex)
    // Handle loop wrap-around
    const wrappedDiff = Math.min(diff, total - diff)
    return wrappedDiff <= RENDER_WINDOW
  }

  return (
    <div className="relative">
      {/* Carousel viewport */}
      <div className="-mt-3 overflow-hidden pt-3" ref={emblaRef}>
        <div className="flex gap-4">
          {slides.map((child, index) => (
            <div
              key={index}
              className="min-w-0 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
            >
              {isInWindow(index) ? (
                child
              ) : (
                <div className="aspect-[3/4]" aria-hidden />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      {showControls && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="bg-background/75 border-border/70 hover:bg-background absolute top-1/2 left-3 -translate-y-1/2 rounded-full shadow-lg backdrop-blur"
            onClick={scrollPrev}
            aria-label={t('previous')}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="bg-background/75 border-border/70 hover:bg-background absolute top-1/2 right-3 -translate-y-1/2 rounded-full shadow-lg backdrop-blur"
            onClick={scrollNext}
            aria-label={t('next')}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </>
      )}

      {/* Dots — hit area ≥24×24 (WCAG 2.5.8) via padding transparente */}
      {showDots && scrollSnaps.length > 1 && (
        <div
          className="mt-8 flex justify-center gap-1"
          role="tablist"
          aria-label={t('pagination')}
        >
          {scrollSnaps.map((_, index) => {
            const isActive = index === selectedIndex
            return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={t('goToSlide', { index: index + 1 })}
                onClick={() => scrollTo(index)}
                className="focus-visible:ring-ring group inline-flex h-6 w-6 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2.5 rounded-full transition-all ${
                    isActive
                      ? 'bg-primary w-7'
                      : 'bg-muted-foreground/30 group-hover:bg-muted-foreground/50 w-2.5'
                  }`}
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
