'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const galleryImages = [
  {
    src: '/gympluse/WhatsApp%20Image%202026-12-02%20at%204.09.35%20PM.jpeg',
    alt: 'GymPulse members screen with search, membership filters, and member records.',
    caption: 'Member management',
  },
  {
    src: '/gympluse/WhatsApp%20Image%202026-12-02%20at%204.09.40%20PM.jpeg',
    alt: 'GymPulse fees and dues screen showing outstanding balances and payment actions.',
    caption: 'Fees and dues',
  },
  {
    src: '/gympluse/WhatsApp%20Image%202026-12-02%20at%204.09.45%20PM.jpeg',
    alt: 'GymPulse attendance screen with QR, date, and member check-in controls.',
    caption: 'Attendance tracking',
  },
  {
    src: '/gympluse/WhatsApp%20Image%202026-12-02%20at%204.09.51%20PM.jpeg',
    alt: 'GymPulse dashboard with gym activity, member totals, and quick actions.',
    caption: 'Gym dashboard',
  },
  {
    src: '/gympluse/WhatsApp%20Image%202026-12-02%20at%204.09.56%20PM.jpeg',
    alt: 'GymPulse add member form with member type, ID, and personal details.',
    caption: 'Add a member',
  },
  {
    src: '/gympluse/WhatsApp%20Image%202026-12-02%20at%204.34.21%20PM.jpeg',
    alt: 'GymPulse settings screen with gym profile, equipment, plans, and sync options.',
    caption: 'Gym settings',
  },
]

export default function GymPulseGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const galleryTrackRef = useRef<HTMLDivElement>(null)
  const activeImage =
    activeIndex === null ? null : galleryImages[activeIndex]

  useEffect(() => {
    const dialog = dialogRef.current
    if (activeIndex !== null && dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [activeIndex])

  const showPrevious = () => {
    setActiveIndex((index) =>
      index === null
        ? 0
        : (index - 1 + galleryImages.length) % galleryImages.length,
    )
  }

  const showNext = () => {
    setActiveIndex((index) =>
      index === null ? 0 : (index + 1) % galleryImages.length,
    )
  }

  const scrollToSlide = (index: number) => {
    const track = galleryTrackRef.current
    const slide = track?.children.item(index)

    if (!track || !slide) return

    const slideLeft =
      slide.getBoundingClientRect().left -
      track.getBoundingClientRect().left +
      track.scrollLeft

    track.scrollTo({ left: slideLeft, behavior: 'smooth' })
    setActiveSlide(index)
  }

  const updateActiveSlide = () => {
    const track = galleryTrackRef.current
    if (!track) return

    const trackLeft = track.getBoundingClientRect().left
    let nearestIndex = 0
    let nearestDistance = Number.POSITIVE_INFINITY

    Array.from(track.children).forEach((slide, index) => {
      const distance = Math.abs(slide.getBoundingClientRect().left - trackLeft)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestIndex = index
      }
    })

    setActiveSlide(nearestIndex)
  }

  return (
    <>
      <section
        id="gallery"
        aria-labelledby="gympulse-gallery-title"
        className="border-b border-white/10 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h2
              id="gympulse-gallery-title"
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              GymPulse Gallery
            </h2>
            <p className="mt-4 leading-8 text-white/65">
              Take a closer look at the GymPulse experience.
            </p>
          </div>

          <div
            ref={galleryTrackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="GymPulse screenshots"
            onScroll={updateActiveSlide}
            className="mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:snap-none lg:grid-cols-3"
          >
            {galleryImages.map((image, index) => (
              <figure
                key={image.src}
                className="group w-full min-w-0 shrink-0 snap-center overflow-hidden rounded-2xl bg-white/[0.04] transition-colors hover:bg-white/[0.06] sm:w-auto sm:shrink"
              >
                <button
                  type="button"
                  aria-label={`View ${image.caption} screenshot larger`}
                  onClick={() => setActiveIndex(index)}
                  className="block w-full overflow-hidden rounded-t-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#f5d082]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={720}
                    height={1600}
                    sizes="(min-width: 1280px) 33vw, (min-width: 640px) 45vw, 95vw"
                    className="h-auto w-full object-contain"
                  />
                </button>
                <figcaption className="flex min-h-14 items-center justify-center px-3 py-2.5 text-center text-sm font-semibold leading-5 text-[#f5d082] sm:px-4">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <nav
            aria-label="Gallery navigation"
            className="mt-3 flex items-center justify-center gap-2 sm:hidden"
          >
            <button
              type="button"
              aria-label="Previous screenshot"
              onClick={() =>
                scrollToSlide(
                  (activeSlide - 1 + galleryImages.length) %
                    galleryImages.length,
                )
              }
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#f5d082]/50 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d082]"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>

            <div role="group" aria-label="Choose a screenshot" className="flex items-center gap-1">
              {galleryImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  aria-label={`Go to ${image.caption} screenshot`}
                  aria-current={activeSlide === index ? 'true' : undefined}
                  onClick={() => scrollToSlide(index)}
                  className="inline-flex size-6 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#f5d082]"
                >
                  <span
                    aria-hidden="true"
                    className={`size-2 rounded-full transition-colors ${
                      activeSlide === index
                        ? 'bg-[#f5d082]'
                        : 'bg-white/35'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label="Next screenshot"
              onClick={() =>
                scrollToSlide((activeSlide + 1) % galleryImages.length)
              }
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#f5d082]/50 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d082]"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </nav>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        aria-labelledby="gympulse-gallery-dialog-title"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close()
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            showPrevious()
          } else if (event.key === 'ArrowRight') {
            event.preventDefault()
            showNext()
          }
        }}
        className="m-auto max-h-[92vh] w-[min(94vw,900px)] max-w-none overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a0a] p-0 text-white shadow-2xl backdrop:bg-black/85"
      >
        {activeImage && activeIndex !== null && (
          <div className="flex max-h-[92vh] flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <p
                id="gympulse-gallery-dialog-title"
                className="text-sm font-medium text-white/75"
              >
                {activeImage.caption} · {activeIndex + 1} / {galleryImages.length}
              </p>
              <button
                type="button"
                autoFocus
                aria-label="Close image viewer"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d082]"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <div className="relative flex min-h-0 items-center justify-center px-14 pb-4">
              <button
                type="button"
                aria-label="Previous image"
                onClick={showPrevious}
                className="absolute left-2 z-10 inline-flex size-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d082]"
              >
                <ChevronLeft aria-hidden="true" className="size-6" />
              </button>
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={720}
                height={1600}
                sizes="(max-width: 900px) 94vw, 720px"
                className="max-h-[76vh] w-auto max-w-full object-contain"
              />
              <button
                type="button"
                aria-label="Next image"
                onClick={showNext}
                className="absolute right-2 z-10 inline-flex size-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d082]"
              >
                <ChevronRight aria-hidden="true" className="size-6" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
