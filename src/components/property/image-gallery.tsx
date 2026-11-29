import { ChevronLeft, ChevronRight, Expand } from "lucide-react"
import { useState, type KeyboardEvent } from "react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import type { PropertyImage as PropertyImageType } from "@/types"

import { PropertyImage } from "./property-image"

interface ImageGalleryProps {
  images: PropertyImageType[]
  title: string
}

export function ImageGallery({ images, title }: ImageGalleryProps) {
  // Primary image first.
  const ordered = [...images].sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary) || a.sortOrder - b.sortOrder)
  const [index, setIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const count = ordered.length
  const current = ordered[Math.min(index, count - 1)]

  if (count === 0) {
    return <PropertyImage src={null} alt={`${title} (no photos)`} className="aspect-[16/9] w-full rounded-xl" />
  }

  const go = (delta: number) => setIndex((prev) => (prev + delta + count) % count)

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      go(1)
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      go(-1)
    }
  }

  const counter = `Photo ${index + 1} of ${count}`

  return (
    <section aria-roledescription="carousel" aria-label={`Photos of ${title}`} className="space-y-3">
      <div
        className="group relative overflow-hidden rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={`${counter}. Use the left and right arrow keys to browse.`}
      >
        <PropertyImage
          src={current.url}
          alt={current.alt || title}
          loading="eager"
          className="aspect-[16/10] w-full sm:aspect-[16/9]"
        />
        <span className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2 py-1 text-xs text-white" aria-live="polite">
          {index + 1} / {count}
        </span>
        <Button
          variant="secondary"
          size="sm"
          className="absolute right-3 bottom-3 bg-background/90"
          onClick={() => setLightboxOpen(true)}
        >
          <Expand aria-hidden="true" />
          Full screen
        </Button>
        {count > 1 && (
          <>
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-background/90"
              onClick={() => go(-1)}
              aria-label="Previous photo"
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-background/90"
              onClick={() => go(1)}
              aria-label="Next photo"
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="flex gap-2 overflow-x-auto pb-1" aria-label="Thumbnails">
          {ordered.map((image, i) => (
            <li key={image.id} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "block overflow-hidden rounded-lg border-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  i === index ? "border-primary" : "border-transparent opacity-75 hover:opacity-100"
                )}
              >
                <PropertyImage src={image.url} alt="" className="h-16 w-24 sm:h-20 sm:w-28" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          className="max-w-[calc(100%-1rem)] gap-3 bg-black p-3 text-white ring-0 sm:max-w-6xl"
          onKeyDown={handleKeyDown}
        >
          <DialogTitle className="text-white">{title}</DialogTitle>
          <DialogDescription className="text-white/70">{counter}. Use the arrow keys to browse.</DialogDescription>
          <div className="relative">
            <PropertyImage
              src={current.url}
              alt={current.alt || title}
              loading="eager"
              className="max-h-[75vh] w-full object-contain"
            />
            {count > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="icon-lg"
                  className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full"
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                >
                  <ChevronLeft aria-hidden="true" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon-lg"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full"
                  onClick={() => go(1)}
                  aria-label="Next photo"
                >
                  <ChevronRight aria-hidden="true" />
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
