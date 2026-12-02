import type {
  ListingType,
  Property,
  PropertyStatus,
  PropertyType,
} from "@/types"

import { daysAgo } from "./seed-utils"

interface SeedRow {
  title: string
  description: string
  price: number
  listingType: ListingType
  propertyType: PropertyType
  address: string
  city: string
  district: string
  bedrooms: number
  bathrooms: number
  areaSqm: number
  status: PropertyStatus
  isFeatured: boolean
  agentId: string
  age: number
}

// Prices are in Thai baht (THB), sale price or monthly rent.
// `district` holds the Thai province.
const rows: SeedRow[] = [
  {
    title: "Modern 4-Bedroom Family House in Bang Na",
    description:
      "A bright, newly built two-storey house on a quiet soi near Bangkok Patana School and Mega Bangna. Open-plan living and dining, Western and Thai kitchens, four en-suite bedrooms, a rooftop terrace and a private garden. Gated community with 24-hour security.",
    price: 12900000, listingType: "sale", propertyType: "house",
    address: "Soi Bang Na-Trat 25, Bang Na", city: "Bangkok", district: "Bangkok",
    bedrooms: 4, bathrooms: 4, areaSqm: 230, status: "active", isFeatured: true, agentId: "agent-1", age: 3,
  },
  {
    title: "Furnished 2-Bedroom Apartment in Nimman",
    description:
      "Fully furnished apartment in the heart of Nimmanhaemin, walking distance from cafes, co-working spaces and One Nimman. Two bedrooms, a cozy living room with balcony, equipped kitchen, fast fibre internet and lift. Ideal for expats and digital nomads.",
    price: 25000, listingType: "rent", propertyType: "apartment",
    address: "Nimmanhaemin Soi 9, Suthep", city: "Chiang Mai", district: "Chiang Mai",
    bedrooms: 2, bathrooms: 2, areaSqm: 95, status: "active", isFeatured: true, agentId: "agent-3", age: 6,
  },
  {
    title: "Sea View Apartment in Kata, Phuket",
    description:
      "Wake up to views of the Andaman Sea from this third-floor apartment above Kata Beach. Spacious living room, two bedrooms, modern bathrooms and a wide balcony. Close to the beach, restaurants and Kata Noi.",
    price: 7900000, listingType: "sale", propertyType: "apartment",
    address: "Kata Road, Karon", city: "Phuket", district: "Phuket",
    bedrooms: 2, bathrooms: 2, areaSqm: 110, status: "active", isFeatured: true, agentId: "agent-2", age: 9,
  },
  {
    title: "Traditional Lanna Teak House near Chiang Mai Old City",
    description:
      "Beautifully restored Lanna-style teak house with carved gables, polished wooden floors and a shaded courtyard. Three bedrooms, an open sala and a modern kitchen. Steps away from Wat Phra Singh and the Sunday Walking Street.",
    price: 9500000, listingType: "sale", propertyType: "house",
    address: "Ratchamanka Road, Phra Sing", city: "Chiang Mai", district: "Chiang Mai",
    bedrooms: 3, bathrooms: 2, areaSqm: 140, status: "active", isFeatured: true, agentId: "agent-3", age: 14,
  },
  {
    title: "Luxury Condo with Pool in Ari",
    description:
      "Premium condominium unit in a high-rise with infinity pool, gym, a children's play area and 24/7 security. Three bedrooms, two balconies, imported fittings and two parking spaces. Five minutes' walk to BTS Ari.",
    price: 15500000, listingType: "sale", propertyType: "condo",
    address: "Phahonyothin Soi 7, Phaya Thai", city: "Bangkok", district: "Bangkok",
    bedrooms: 3, bathrooms: 3, areaSqm: 155, status: "active", isFeatured: true, agentId: "agent-1", age: 18,
  },
  {
    title: "Residential Land in Hua Hin (1 Ngan)",
    description:
      "Flat, square 1-ngan plot in a growing residential area west of Hua Hin town, close to schools, Bluport mall and Phetkasem Road. Concrete road access, electricity and water lines available. Clean chanote title.",
    price: 3200000, listingType: "sale", propertyType: "land",
    address: "Soi Hua Hin 112, Nong Kae", city: "Hua Hin", district: "Prachuap Khiri Khan",
    bedrooms: 0, bathrooms: 0, areaSqm: 400, status: "active", isFeatured: true, agentId: "agent-2", age: 21,
  },
  {
    title: "Office Space for Rent on Huay Kaew Road",
    description:
      "Open-plan commercial floor of 280 sqm on Huay Kaew Road, suitable for offices, NGOs or a showroom. Lift, backup generator, parking for 6 cars and two washrooms per floor.",
    price: 98000, listingType: "rent", propertyType: "commercial",
    address: "Huay Kaew Road, Chang Phueak", city: "Chiang Mai", district: "Chiang Mai",
    bedrooms: 0, bathrooms: 2, areaSqm: 280, status: "active", isFeatured: false, agentId: "agent-3", age: 24,
  },
  {
    title: "Cozy 1-Bedroom Condo near BTS On Nut",
    description:
      "Compact and well-maintained one-bedroom unit on the 12th floor, a short walk from BTS On Nut and Lotus's. Fully furnished, with washing machine, pool and fitness centre in the building. Suitable for a single professional or a couple.",
    price: 13000, listingType: "rent", propertyType: "apartment",
    address: "Sukhumvit Soi 77, Suan Luang", city: "Bangkok", district: "Bangkok",
    bedrooms: 1, bathrooms: 1, areaSqm: 35, status: "active", isFeatured: false, agentId: "agent-1", age: 27,
  },
  {
    title: "Pool Villa with Garden in Prawet",
    description:
      "Elegant single-detached villa in a gated Prawet community with a private pool, large lawn, five bedrooms, a home office and maid's quarters. Solar panels, EV charger and 24-hour security. Easy access to Suvarnabhumi Airport.",
    price: 28500000, listingType: "sale", propertyType: "house",
    address: "Chaloem Phrakiat Rama 9 Soi 28, Prawet", city: "Bangkok", district: "Bangkok",
    bedrooms: 5, bathrooms: 5, areaSqm: 320, status: "active", isFeatured: false, agentId: "agent-1", age: 31,
  },
  {
    title: "Family House for Rent in Hang Dong",
    description:
      "Spacious two-storey house available for long-term rent in a quiet moo baan. Four bedrooms, a Thai and a Western kitchen, parking for two cars and mountain views. Close to international schools and the Canal Road.",
    price: 35000, listingType: "rent", propertyType: "house",
    address: "Hang Dong-Samoeng Road, Ban Waen", city: "Chiang Mai", district: "Chiang Mai",
    bedrooms: 4, bathrooms: 3, areaSqm: 190, status: "active", isFeatured: false, agentId: "agent-3", age: 35,
  },
  {
    title: "Studio Condo near Jomtien Beach",
    description:
      "Neat furnished studio with kitchenette and attached bathroom, five minutes from Jomtien Beach. Pool, gym and Wi-Fi included; water and electricity metered separately.",
    price: 9500, listingType: "rent", propertyType: "apartment",
    address: "Jomtien Second Road, Nong Prue", city: "Pattaya", district: "Chon Buri",
    bedrooms: 1, bathrooms: 1, areaSqm: 35, status: "active", isFeatured: false, agentId: "agent-2", age: 38,
  },
  {
    title: "Commercial Shop Space on Second Road",
    description:
      "Ground-floor shop on a busy commercial street in central Pattaya. High footfall, wide frontage and a storage room at the back. Suitable for retail, a pharmacy or a cafe.",
    price: 45000, listingType: "rent", propertyType: "commercial",
    address: "Pattaya Second Road, Nong Prue", city: "Pattaya", district: "Chon Buri",
    bedrooms: 0, bathrooms: 1, areaSqm: 60, status: "active", isFeatured: false, agentId: "agent-2", age: 42,
  },
  {
    title: "3-Bedroom Apartment near Central Festival",
    description:
      "Three-bedroom apartment in a well-managed complex with lift, pool, a children's park and security. East-facing with plenty of morning sunlight and views of Doi Suthep.",
    price: 4900000, listingType: "sale", propertyType: "apartment",
    address: "Super Highway Road, Fa Ham", city: "Chiang Mai", district: "Chiang Mai",
    bedrooms: 3, bathrooms: 2, areaSqm: 120, status: "active", isFeatured: false, agentId: "agent-3", age: 46,
  },
  {
    title: "Land near Nai Harn Beach (4 Rai)",
    description:
      "Four rai of gently sloping land a few minutes from Nai Harn Beach and Rawai. Excellent for a boutique resort or pool-villa development. Paved road access and full chanote title.",
    price: 48000000, listingType: "sale", propertyType: "land",
    address: "Wiset Road, Rawai", city: "Phuket", district: "Phuket",
    bedrooms: 0, bathrooms: 0, areaSqm: 6400, status: "active", isFeatured: false, agentId: "agent-2", age: 50,
  },
  {
    title: "Newly Built Pool Villa in Hua Hin",
    description:
      "Single-storey modern villa in a quiet Hua Hin development. Three bedrooms, a private pool, open-plan kitchen and a covered carport. Tiled flooring and quality fittings throughout.",
    price: 6900000, listingType: "sale", propertyType: "house",
    address: "Soi Hua Na, Nong Kae", city: "Hua Hin", district: "Prachuap Khiri Khan",
    bedrooms: 3, bathrooms: 3, areaSqm: 160, status: "active", isFeatured: false, agentId: "agent-2", age: 55,
  },
  {
    title: "Penthouse Condo near Lumphini Park",
    description:
      "Top-floor penthouse in a boutique condominium in the embassy district. Private terrace, three bedrooms, double-height living room and premium finishes. Concierge and underground parking.",
    price: 180000, listingType: "rent", propertyType: "condo",
    address: "Soi Ton Son, Lumphini", city: "Bangkok", district: "Bangkok",
    bedrooms: 3, bathrooms: 3, areaSqm: 210, status: "active", isFeatured: false, agentId: "agent-1", age: 60,
  },
  {
    title: "Affordable 2-Bedroom Apartment in San Sai",
    description:
      "Budget-friendly two-bedroom apartment north of the city. Separate kitchen and living room, shared rooftop, 24-hour security. Close to schools and Maejo University.",
    price: 8500, listingType: "rent", propertyType: "apartment",
    address: "Chiang Mai-Phrao Road, San Sai Noi", city: "Chiang Mai", district: "Chiang Mai",
    bedrooms: 2, bathrooms: 1, areaSqm: 70, status: "active", isFeatured: false, agentId: "agent-3", age: 66,
  },
  {
    title: "Hillside Plot with Sea View in Kamala",
    description:
      "2-ngan hillside plot with an unobstructed view over Kamala Bay. Ideal for a private pool villa or holiday home. Road access up to the plot.",
    price: 12000000, listingType: "sale", propertyType: "land",
    address: "Kamala Beach Road, Kathu", city: "Phuket", district: "Phuket",
    bedrooms: 0, bathrooms: 0, areaSqm: 800, status: "pending", isFeatured: false, agentId: "agent-2", age: 2,
  },
  {
    title: "Townhouse in Lat Phrao",
    description:
      "Three-storey townhouse with four bedrooms and two living rooms, close to MRT Lat Phrao and Central Ladprao. Recently painted, with parking for one car.",
    price: 5900000, listingType: "sale", propertyType: "house",
    address: "Lat Phrao Soi 101, Khlong Chan", city: "Bangkok", district: "Bangkok",
    bedrooms: 4, bathrooms: 3, areaSqm: 175, status: "pending", isFeatured: false, agentId: "agent-1", age: 1,
  },
  {
    title: "Premium Office Floor on Silom",
    description:
      "Premium office floor on Silom Road. Details and photos are still being prepared by the agent before publishing.",
    price: 270000, listingType: "rent", propertyType: "commercial",
    address: "Silom Road, Bang Rak", city: "Bangkok", district: "Bangkok",
    bedrooms: 0, bathrooms: 2, areaSqm: 300, status: "draft", isFeatured: false, agentId: "agent-1", age: 4,
  },
  {
    title: "Condo Unit near Maya Mall",
    description:
      "Two-bedroom condo unit with gym and rooftop pool access in a modern building opposite Maya Lifestyle Shopping Center.",
    price: 6800000, listingType: "sale", propertyType: "condo",
    address: "Huay Kaew Road, Chang Phueak", city: "Chiang Mai", district: "Chiang Mai",
    bedrooms: 2, bathrooms: 2, areaSqm: 98, status: "sold", isFeatured: false, agentId: "agent-3", age: 75,
  },
  {
    title: "Furnished House for Rent in Chalong",
    description:
      "Peaceful furnished house among palm trees in Chalong, 15 minutes from Rawai beach. Three bedrooms, a garden and a small pool.",
    price: 40000, listingType: "rent", propertyType: "house",
    address: "Chao Fa West Road, Chalong", city: "Phuket", district: "Phuket",
    bedrooms: 3, bathrooms: 2, areaSqm: 150, status: "rented", isFeatured: false, agentId: "agent-2", age: 82,
  },
  {
    title: "Shop for Sale in Chiang Mai Old Town",
    description:
      "Small ground-floor shop in the old town. This listing was rejected by moderation because the photos did not match the property.",
    price: 3500000, listingType: "sale", propertyType: "commercial",
    address: "Tha Phae Road, Chang Moi", city: "Chiang Mai", district: "Chiang Mai",
    bedrooms: 0, bathrooms: 1, areaSqm: 40, status: "rejected", isFeatured: false, agentId: "agent-3", age: 12,
  },
  {
    title: "Spacious 3-Bedroom Condo in Pratumnak",
    description:
      "Three-bedroom condo on the 8th floor with lift, parking, pool and security. Between Pattaya and Jomtien beaches, close to Bangkok Hospital Pattaya. Ideal for families.",
    price: 28000, listingType: "rent", propertyType: "apartment",
    address: "Pratumnak Soi 5, Nong Prue", city: "Pattaya", district: "Chon Buri",
    bedrooms: 3, bathrooms: 2, areaSqm: 115, status: "active", isFeatured: false, agentId: "agent-2", age: 88,
  },
]

export const seedProperties: Property[] = rows.map(({ age, ...rest }, index) => {
  const createdAt = daysAgo(age, index % 7)
  return {
    ...rest,
    id: `prop-${String(index + 1).padStart(2, "0")}`,
    createdAt,
    updatedAt: createdAt,
  }
})
