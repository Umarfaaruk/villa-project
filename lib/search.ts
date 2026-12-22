import { maxGuests, type Amenity, type Estate, type Vibe } from "./data.ts"

export type PriceRange = "under-2000" | "2000-2500" | "over-2500"

export type EstateFilters = {
  location?: string
  guests?: number
  price?: PriceRange | null
  vibe?: Vibe | null
  amenity?: Amenity | null
  /** Exact count, except "6" which means six or more */
  bedrooms?: "3" | "4" | "5" | "6" | null
}

const priceRanges: Record<PriceRange, (price: number) => boolean> = {
  "under-2000": (p) => p < 2000,
  "2000-2500": (p) => p >= 2000 && p <= 2500,
  "over-2500": (p) => p > 2500,
}

export function filterEstates(estates: Estate[], filters: EstateFilters): Estate[] {
  const query = filters.location?.trim().toLowerCase()

  return estates.filter((e) => {
    if (query && !`${e.name} ${e.location} ${e.blurb}`.toLowerCase().includes(query)) return false
    if (filters.guests && maxGuests(e) < filters.guests) return false
    if (filters.price && !priceRanges[filters.price](e.price)) return false
    if (filters.vibe && e.vibe !== filters.vibe) return false
    if (filters.amenity && !e.amenities.includes(filters.amenity)) return false
    if (filters.bedrooms) {
      const wanted = Number(filters.bedrooms)
      if (wanted === 6 ? e.bedrooms < 6 : e.bedrooms !== wanted) return false
    }
    return true
  })
}
