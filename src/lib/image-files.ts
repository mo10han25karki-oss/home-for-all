export const MAX_IMAGE_BYTES = 1.5 * 1024 * 1024 // 1.5 MB per original file
export const MAX_IMAGES = 10
const MAX_DIMENSION = 1280
const JPEG_QUALITY = 0.8

export interface ReadImagesResult {
  dataUrls: { url: string; name: string }[]
  errors: string[]
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error(`Could not read ${file.name}`))
    reader.readAsDataURL(file)
  })
}

/**
 * Downscales an image to at most 1280px and re-encodes it as JPEG so it fits
 * in localStorage. Falls back to the original data URL if the browser can't.
 */
async function compress(file: File): Promise<string> {
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement("canvas")
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    const context = canvas.getContext("2d")
    if (!context) throw new Error("Canvas not supported")
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    return canvas.toDataURL("image/jpeg", JPEG_QUALITY)
  } catch {
    return readAsDataUrl(file)
  }
}

/** Validates and converts picked files to (compressed) data URLs. */
export async function readImageFiles(files: File[], remainingSlots: number): Promise<ReadImagesResult> {
  const errors: string[] = []
  const accepted: File[] = []
  for (const file of files) {
    if (!file.type.startsWith("image/")) {
      errors.push(`${file.name} is not an image.`)
    } else if (file.size > MAX_IMAGE_BYTES) {
      errors.push(`${file.name} is larger than 1.5 MB.`)
    } else if (accepted.length >= remainingSlots) {
      errors.push(`You can upload at most ${MAX_IMAGES} photos per listing.`)
      break
    } else {
      accepted.push(file)
    }
  }
  const dataUrls = await Promise.all(
    accepted.map(async (file) => ({ url: await compress(file), name: file.name }))
  )
  return { dataUrls, errors }
}
