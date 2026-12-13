'use client'

import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

type Testimonial = {
  slug: string
  name: string
  context?: string
  quote: string
}

export default function TestimonialCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const hasMultiple = testimonials.length > 1

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length)
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % testimonials.length)
  }

  return (
    <section className="bg-muted py-16 md:py-20" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Partner feedback</p>
            <h2 id="testimonials-heading" className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">
              Words from the people we work with.
            </h2>
          </div>
          {hasMultiple && (
            <div className="flex items-center gap-2" role="group" aria-label="Testimonial controls">
              <button
                type="button"
                onClick={showPrevious}
                className="inline-flex size-11 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-background/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                aria-label="Previous testimonial"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                className="inline-flex size-11 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-background/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                aria-label="Next testimonial"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {testimonials.length > 0 ? (
          <div className="mt-7 overflow-hidden border border-border bg-background" role="region" aria-roledescription="carousel" aria-label="Client testimonials">
            <div
              className="flex transition-transform duration-500 motion-reduce:transition-none"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              aria-live="polite"
            >
              {testimonials.map((testimonial, index) => (
                <figure
                  key={testimonial.slug}
                  className="flex min-w-full flex-col justify-between gap-8 p-6 sm:p-9 md:min-h-72 md:p-12"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${testimonials.length}`}
                  aria-hidden={index !== activeIndex}
                >
                  <blockquote className="max-w-4xl text-pretty text-xl font-medium leading-relaxed sm:text-2xl md:text-3xl">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption>
                    <cite className="not-italic font-bold">{testimonial.name}</cite>
                    {testimonial.context && <span className="mt-1 block text-sm text-muted-foreground">{testimonial.context}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : (
          <p className="mt-7 border border-border bg-background p-6 leading-relaxed text-muted-foreground sm:p-9">
            Client stories will appear here as feedback is shared and published.
          </p>
        )}

        {hasMultiple && (
          <div className="mt-4 flex items-center justify-end gap-4">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {activeIndex + 1} <span aria-hidden="true">/</span> {testimonials.length}
            </p>
            <div className="flex items-center gap-2" role="group" aria-label="Choose a testimonial">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.slug}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="inline-flex size-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                >
                  <span
                    aria-hidden="true"
                    className={`size-3 rounded-full border border-brand ${index === activeIndex ? 'bg-brand' : 'bg-transparent'}`}
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
