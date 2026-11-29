import { ImageOff } from "lucide-react"
import { useState, type ImgHTMLAttributes } from "react"

import { cn } from "@/lib/utils"

type PropertyImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string | null | undefined
  alt: string
}

/** <img> with a neutral placeholder when the URL is missing or fails to load. */
export function PropertyImage({ src, alt, className, ...props }: PropertyImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn("flex items-center justify-center bg-muted text-muted-foreground", className)}
      >
        <ImageOff className="size-8" aria-hidden="true" />
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={cn("bg-muted object-cover", className)}
      {...props}
    />
  )
}
