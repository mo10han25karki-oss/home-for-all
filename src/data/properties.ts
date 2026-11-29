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

const rows: SeedRow[] = [
  {
    title: "Modern 4BHK Family House in Budhanilkantha",
    description:
      "A bright, newly built two-and-a-half storey house on a quiet lane near Budhanilkantha School. Open-plan living and dining, modular kitchen, four en-suite bedrooms, a rooftop terrace with mountain views and a private garden. 24-hour water supply and 16-foot road access.",
    price: 10100000, listingType: "sale", propertyType: "house",
    address: "Narayanthan Marg, Budhanilkantha-3", city: "Kathmandu", district: "Kathmandu",
    bedrooms: 4, bathrooms: 4, areaSqm: 230, status: "active", isFeatured: true, agentId: "agent-1", age: 3,
  },
  {
    title: "Furnished 2BHK Apartment in Jhamsikhel",
    description:
      "Fully furnished apartment in the heart of Jhamsikhel, walking distance from cafes, restaurants and international schools. Two bedrooms, a cozy living room with balcony, equipped kitchen, backup power and lift. Ideal for expats and young professionals.",
    price: 15500, listingType: "rent", propertyType: "apartment",
    address: "Jhamsikhel Road, Sanepa", city: "Lalitpur", district: "Lalitpur",
    bedrooms: 2, bathrooms: 2, areaSqm: 95, status: "active", isFeatured: true, agentId: "agent-3", age: 6,
  },
  {
    title: "Lakeside View Apartment, Pokhara",
    description:
      "Wake up to views of Phewa Lake and the Annapurna range from this third-floor apartment in Lakeside. Spacious living room, two bedrooms, modern bathroom and a wide balcony. Close to the lake promenade, restaurants and the tourist hub.",
    price: 4400000, listingType: "sale", propertyType: "apartment",
    address: "Street 13, Lakeside, Pokhara-6", city: "Pokhara", district: "Kaski",
    bedrooms: 2, bathrooms: 2, areaSqm: 110, status: "active", isFeatured: true, agentId: "agent-2", age: 9,
  },
  {
    title: "Traditional Newari House near Bhaktapur Durbar Square",
    description:
      "Beautifully restored Newari townhouse with carved wooden windows, exposed brick and a courtyard. Three floors with three bedrooms, a family room and a rooftop kitchen in the traditional style. Steps away from Durbar Square and Taumadhi Tole.",
    price: 7400000, listingType: "sale", propertyType: "house",
    address: "Taumadhi Tole, Bhaktapur-11", city: "Bhaktapur", district: "Bhaktapur",
    bedrooms: 3, bathrooms: 2, areaSqm: 140, status: "active", isFeatured: true, agentId: "agent-3", age: 14,
  },
  {
    title: "Luxury Condo with Pool in Dhapasi",
    description:
      "Premium condominium unit in a gated community with swimming pool, gym, a children's play area and 24/7 security. Three bedrooms, two balconies, imported fittings and a dedicated parking space.",
    price: 6550000, listingType: "sale", propertyType: "condo",
    address: "Dhapasi Heights, Tokha-6", city: "Kathmandu", district: "Kathmandu",
    bedrooms: 3, bathrooms: 3, areaSqm: 155, status: "active", isFeatured: true, agentId: "agent-1", age: 18,
  },
  {
    title: "Residential Land in Bharatpur (8 Aana)",
    description:
      "Flat, square 8-aana plot in a developing residential area of Bharatpur, close to the main highway, schools and Chitwan Medical College. 20-foot road access, electricity and water lines available. Clean lalpurja.",
    price: 2250000, listingType: "sale", propertyType: "land",
    address: "Shantichowk, Bharatpur-10", city: "Chitwan", district: "Chitwan",
    bedrooms: 0, bathrooms: 0, areaSqm: 254, status: "active", isFeatured: true, agentId: "agent-2", age: 21,
  },
  {
    title: "Office Space for Rent in Kupondole",
    description:
      "Open-plan commercial floor of 280 sqm on the main Kupondole road, suitable for offices, NGOs or a showroom. Lift, backup generator, parking for 6 cars and two washrooms per floor.",
    price: 52000, listingType: "rent", propertyType: "commercial",
    address: "Kupondole Height, Lalitpur-10", city: "Lalitpur", district: "Lalitpur",
    bedrooms: 0, bathrooms: 2, areaSqm: 280, status: "active", isFeatured: false, agentId: "agent-3", age: 24,
  },
  {
    title: "Cozy 1BHK Flat in Baneshwor",
    description:
      "Compact and well-maintained one-bedroom flat on the second floor, close to New Baneshwor chowk and public transport. Separate kitchen, attached bathroom and a small balcony. Suitable for a single professional or a couple.",
    price: 5200, listingType: "rent", propertyType: "apartment",
    address: "Shankhamul Marg, New Baneshwor", city: "Kathmandu", district: "Kathmandu",
    bedrooms: 1, bathrooms: 1, areaSqm: 48, status: "active", isFeatured: false, agentId: "agent-1", age: 27,
  },
  {
    title: "Bungalow with Garden in Bhaisepati",
    description:
      "Elegant bungalow in the planned Bhaisepati residential area with a large lawn, five bedrooms, a home office and staff quarters. Solar water heating, deep boring and 24-hour security in the colony.",
    price: 16200000, listingType: "sale", propertyType: "house",
    address: "Bhaisepati Awasiya Kshetra, Lalitpur-25", city: "Lalitpur", district: "Lalitpur",
    bedrooms: 5, bathrooms: 5, areaSqm: 320, status: "active", isFeatured: false, agentId: "agent-1", age: 31,
  },
  {
    title: "Family House for Rent in Suryabinayak",
    description:
      "Spacious three-storey house available for long-term rent. Four bedrooms, two kitchens, parking for two cars and a rooftop with views of the valley. Quiet neighbourhood close to the Araniko Highway.",
    price: 13000, listingType: "rent", propertyType: "house",
    address: "Gundu Road, Suryabinayak-7", city: "Bhaktapur", district: "Bhaktapur",
    bedrooms: 4, bathrooms: 3, areaSqm: 190, status: "active", isFeatured: false, agentId: "agent-3", age: 35,
  },
  {
    title: "Studio Apartment near Pokhara University",
    description:
      "Neat studio unit with kitchenette and attached bathroom, ideal for students and young professionals. Wi-Fi included, water and electricity metered separately.",
    price: 3500, listingType: "rent", propertyType: "apartment",
    address: "Dhungepatan, Pokhara-30", city: "Pokhara", district: "Kaski",
    bedrooms: 1, bathrooms: 1, areaSqm: 35, status: "active", isFeatured: false, agentId: "agent-2", age: 38,
  },
  {
    title: "Commercial Shop Space at Chipledhunga",
    description:
      "Ground-floor shop on a busy commercial street in central Pokhara. High footfall, wide frontage and a storage room at the back. Suitable for retail, a pharmacy or a cafe.",
    price: 20000, listingType: "rent", propertyType: "commercial",
    address: "Chipledhunga, Pokhara-4", city: "Pokhara", district: "Kaski",
    bedrooms: 0, bathrooms: 1, areaSqm: 60, status: "active", isFeatured: false, agentId: "agent-2", age: 42,
  },
  {
    title: "3BHK Apartment in Imadol",
    description:
      "Three-bedroom apartment in a well-managed housing complex with lift, power backup, a children's park and security. South-facing with plenty of sunlight.",
    price: 3900000, listingType: "sale", propertyType: "apartment",
    address: "Imadol-4, Mahalaxmi Municipality", city: "Lalitpur", district: "Lalitpur",
    bedrooms: 3, bathrooms: 2, areaSqm: 120, status: "active", isFeatured: false, agentId: "agent-3", age: 46,
  },
  {
    title: "Riverside Land near Sauraha",
    description:
      "One bigha of land close to the Rapti River and the Chitwan National Park entrance. Excellent for a resort, homestay or farmhouse project. Motorable road access.",
    price: 7600000, listingType: "sale", propertyType: "land",
    address: "Sauraha Road, Ratnanagar-6", city: "Chitwan", district: "Chitwan",
    bedrooms: 0, bathrooms: 0, areaSqm: 6773, status: "active", isFeatured: false, agentId: "agent-2", age: 50,
  },
  {
    title: "Newly Built House in Narayangarh",
    description:
      "Two-storey modern house close to Narayangarh bazaar. Three bedrooms, a puja room, modular kitchen and a car garage. Tiled flooring and quality fittings throughout.",
    price: 4700000, listingType: "sale", propertyType: "house",
    address: "Pulchowk, Narayangarh, Bharatpur-3", city: "Chitwan", district: "Chitwan",
    bedrooms: 3, bathrooms: 3, areaSqm: 160, status: "active", isFeatured: false, agentId: "agent-2", age: 55,
  },
  {
    title: "Penthouse Condo in Lazimpat",
    description:
      "Top-floor penthouse in a boutique condominium in the embassy area. Private terrace, three bedrooms, double-height living room and premium finishes. Concierge and underground parking.",
    price: 36000, listingType: "rent", propertyType: "condo",
    address: "Lazimpat Road, Kathmandu-2", city: "Kathmandu", district: "Kathmandu",
    bedrooms: 3, bathrooms: 3, areaSqm: 210, status: "active", isFeatured: false, agentId: "agent-1", age: 60,
  },
  {
    title: "Affordable 2BHK Flat in Thimi",
    description:
      "Budget-friendly two-bedroom flat near Madhyapur Thimi. Separate kitchen and living room, shared rooftop, 24-hour water. Close to schools and the Kathmandu-Bhaktapur road.",
    price: 4300, listingType: "rent", propertyType: "apartment",
    address: "Bode, Madhyapur Thimi-6", city: "Bhaktapur", district: "Bhaktapur",
    bedrooms: 2, bathrooms: 1, areaSqm: 70, status: "active", isFeatured: false, agentId: "agent-3", age: 66,
  },
  {
    title: "Plot with Annapurna View in Sarangkot",
    description:
      "12-aana hillside plot with an unobstructed view of Machhapuchhre and the Annapurna range. Ideal for a boutique hotel or holiday home. Road access up to the plot.",
    price: 3450000, listingType: "sale", propertyType: "land",
    address: "Sarangkot-18, Pokhara", city: "Pokhara", district: "Kaski",
    bedrooms: 0, bathrooms: 0, areaSqm: 381, status: "pending", isFeatured: false, agentId: "agent-2", age: 2,
  },
  {
    title: "Duplex House in Kalanki",
    description:
      "Duplex with four bedrooms and two living rooms, close to Kalanki chowk and the ring road. Recently painted, with parking for one car.",
    price: 5700000, listingType: "sale", propertyType: "house",
    address: "Khasibazar, Kalanki-14", city: "Kathmandu", district: "Kathmandu",
    bedrooms: 4, bathrooms: 3, areaSqm: 175, status: "pending", isFeatured: false, agentId: "agent-1", age: 1,
  },
  {
    title: "Premium Office Floor in Durbarmarg",
    description:
      "Premium office floor on Durbarmarg. Details and photos are still being prepared by the agent before publishing.",
    price: 83000, listingType: "rent", propertyType: "commercial",
    address: "Durbarmarg, Kathmandu-1", city: "Kathmandu", district: "Kathmandu",
    bedrooms: 0, bathrooms: 2, areaSqm: 300, status: "draft", isFeatured: false, agentId: "agent-1", age: 4,
  },
  {
    title: "Condo Unit in Satdobato",
    description:
      "Two-bedroom condo unit with gym and rooftop garden access in a modern complex near Satdobato chowk.",
    price: 3380000, listingType: "sale", propertyType: "condo",
    address: "Satdobato, Lalitpur-15", city: "Lalitpur", district: "Lalitpur",
    bedrooms: 2, bathrooms: 2, areaSqm: 98, status: "sold", isFeatured: false, agentId: "agent-3", age: 75,
  },
  {
    title: "Furnished House for Rent in Hemja",
    description:
      "Peaceful furnished house among the fields of Hemja, 20 minutes from Lakeside. Three bedrooms, a garden and mountain views.",
    price: 9500, listingType: "rent", propertyType: "house",
    address: "Hemja-25, Pokhara", city: "Pokhara", district: "Kaski",
    bedrooms: 3, bathrooms: 2, areaSqm: 150, status: "rented", isFeatured: false, agentId: "agent-2", age: 82,
  },
  {
    title: "Shop for Sale in Bhaktapur Old Town",
    description:
      "Small ground-floor shop in the old town. This listing was rejected by moderation because the photos did not match the property.",
    price: 2000000, listingType: "sale", propertyType: "commercial",
    address: "Dattatreya Square, Bhaktapur-9", city: "Bhaktapur", district: "Bhaktapur",
    bedrooms: 0, bathrooms: 1, areaSqm: 40, status: "rejected", isFeatured: false, agentId: "agent-3", age: 12,
  },
  {
    title: "Spacious 3BHK Apartment in Bharatpur",
    description:
      "Three-bedroom apartment on the third floor with lift, parking and security. Close to Bharatpur Hospital and the main bazaar. Ideal for families.",
    price: 8300, listingType: "rent", propertyType: "apartment",
    address: "Hakimchowk, Bharatpur-7", city: "Chitwan", district: "Chitwan",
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
