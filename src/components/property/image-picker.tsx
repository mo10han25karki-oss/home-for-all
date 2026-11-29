import { ImagePlus, Loader2, Star, Trash2 } from "lucide-react"
import { useId, useRef, useState, type ChangeEvent } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { MAX_IMAGES, readImageFiles } from "@/lib/image-files"
import { cn } from "@/lib/utils"

import { PropertyImage } from "./property-image"

export interface PickedImage {
  id: string
  url: string
  alt: string
  isPrimary: boolean
}

interface ImagePickerProps {
  images: PickedImage[]
  /** Called with new data URLs picked by the user */
  onAdd: (images: { url: string; alt: string }[]) => void
  onRemove: (id: string) => void
  onSetPrimary: (id: string) => void
  /** Disables the controls (e.g. while saving) */
  busy?: boolean
  altPrefix: string
}

/** Upload + preview grid with remove / set-cover actions. */
export function ImagePicker({ images, onAdd, onRemove, onSetPrimary, busy = false, altPrefix }: ImagePickerProps) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [reading, setReading] = useState(false)
  const remaining = MAX_IMAGES - images.length

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    event.target.value = "" // allow picking the same file again
    if (files.length === 0) return
    setReading(true)
    try {
      const { dataUrls, errors } = await readImageFiles(files, remaining)
      errors.forEach((message) => toast.error(message))
      if (dataUrls.length > 0) {
        onAdd(dataUrls.map((item, i) => ({ url: item.url, alt: `${altPrefix} - photo ${images.length + i + 1}` })))
      }
    } finally {
      setReading(false)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={handleChange}
          disabled={busy || reading || remaining <= 0}
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => inputRef.current?.click()}
          disabled={busy || reading || remaining <= 0}
          aria-describedby={`${inputId}-hint`}
        >
          {reading ? <Loader2 className="animate-spin" aria-hidden="true" /> : <ImagePlus aria-hidden="true" />}
          Add photos
        </Button>
        <p id={`${inputId}-hint`} className="text-sm text-muted-foreground">
          JPG/PNG, max 1.5 MB each, up to {MAX_IMAGES} photos ({images.length}/{MAX_IMAGES}). Photos are resized to save space.
        </p>
      </div>

      {images.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          No photos yet. The first photo becomes the cover.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4" aria-label="Selected photos">
          {images.map((image, index) => (
            <li
              key={image.id}
              className={cn("overflow-hidden rounded-lg border-2", image.isPrimary ? "border-primary" : "border-transparent")}
            >
              <div className="relative">
                <PropertyImage src={image.url} alt={image.alt} className="aspect-[4/3] w-full" />
                {image.isPrimary && (
                  <span className="absolute top-1.5 left-1.5 rounded bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
                    Cover
                  </span>
                )}
              </div>
              <div className="flex gap-1 p-1.5">
                <Button
                  type="button"
                  size="xs"
                  variant="ghost"
                  className="flex-1"
                  disabled={busy || image.isPrimary}
                  onClick={() => onSetPrimary(image.id)}
                  aria-label={`Make photo ${index + 1} the cover`}
                >
                  <Star aria-hidden="true" />
                  Cover
                </Button>
                <Button
                  type="button"
                  size="icon-xs"
                  variant="destructive"
                  disabled={busy}
                  onClick={() => onRemove(image.id)}
                  aria-label={`Remove photo ${index + 1}`}
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
