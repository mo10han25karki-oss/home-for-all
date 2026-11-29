import type { PropertyImage, PropertyType } from "@/types"

import { seedProperties } from "./properties"
import { unsplash } from "./seed-utils"

// Every photo ID below was checked with curl and returned HTTP 200 (image/jpeg).
const exteriors = [
  "1568605114967-8130f3a36994",
  "1570129477492-45c003edd2be",
  "1512917774080-9991f1c4c750",
  "1600596542815-ffad4c1539a9",
  "1600585154340-be6161a56a0c",
  "1564013799919-ab600027ffc6",
  "1580587771525-78b9dba3b914",
  "1613490493576-7fde63acd811",
  "1605276374104-dee2a0ed3cd6",
  "1576941089067-2de3c901e126",
  "1449844908441-8829872d2607",
  "1572120360610-d971b9d7767c",
  "1416331108676-a22ccb276e35",
  "1583608205776-bfd35f0d9f83",
]

const interiors = [
  "1600607687939-ce8a6c25118c",
  "1600566753190-17f0baa2a6c3",
  "1502672260266-1c1ef2d93688",
  "1522708323590-d24dbb6b0267",
  "1560448204-e02f11c3d0e2",
  "1493809842364-78817add7ffb",
  "1484154218962-a197022b5858",
  "1505691938895-1758d7feb511",
  "1554995207-c18c203602cb",
  "1600047509807-ba8f99d2cdde",
  "1600573472550-8090b5e0745e",
  "1600210492486-724fe5c67fb0",
]

const OFFICE = "1497366216548-37526070297c"
const FIELD = "1500382017468-9049fed747ef"

function primaryFor(type: PropertyType, index: number): string {
  if (type === "land") return FIELD
  if (type === "commercial") return OFFICE
  if (type === "apartment" || type === "condo") return interiors[index % interiors.length]
  return exteriors[index % exteriors.length]
}

export const seedPropertyImages: PropertyImage[] = seedProperties.flatMap(
  (property, index) => {
    const count = 3 + (index % 3) // 3–5 images per property
    const primary = primaryFor(property.propertyType, index)
    const pool = property.propertyType === "land" ? exteriors : [...interiors, ...exteriors]
    const extras = pool.filter((id) => id !== primary)
    const ids = [primary]
    for (let i = 0; ids.length < count; i++) {
      const next = extras[(index * 3 + i) % extras.length]
      if (!ids.includes(next)) ids.push(next)
    }
    return ids.map((photoId, sortOrder) => ({
      id: `img-${property.id}-${sortOrder + 1}`,
      propertyId: property.id,
      url: unsplash(photoId),
      alt: sortOrder === 0 ? property.title : `${property.title} - photo ${sortOrder + 1}`,
      isPrimary: sortOrder === 0,
      sortOrder,
    }))
  }
)
