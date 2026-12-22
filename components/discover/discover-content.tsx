"use client"

import { useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { FilterDropdown, type FilterOption } from "@/components/discover/filter-dropdown"
import { MapPanel } from "@/components/discover/map-panel"
import { PropertyCard } from "@/components/discover/property-card"
import { formatStay, nightsBetween, pluralize } from "@/lib/booking"
import { estates, type Amenity, type Estate, type Vibe } from "@/lib/data"
import { filterEstates, type EstateFilters, type PriceRange } from "@/lib/search"

const priceOptions: FilterOption<PriceRange>[] = [
  { value: "under-2000", label: "Under $2,000" },
  { value: "2000-2500", label: "$2,000 – $2,500" },
  { value: "over-2500", label: "Over $2,500" },
]

const vibeOptions: FilterOption<Vibe>[] = [
  { value: "beachfront", label: "Beachfront" },
  { value: "desert", label: "Desert" },
  { value: "zen", label: "Zen Pavilion" },
  { value: "ski", label: "Ski Chalet" },
]

const amenityOptions: FilterOption<Amenity>[] = [
  { value: "beach", label: "Beach Access" },
  { value: "pool", label: "Pool" },
  { value: "garden", label: "Garden" },
  { value: "spa", label: "Spa & Wellness" },
]

const bedroomOptions: FilterOption<NonNullable<EstateFilters["bedrooms"]>>[] = [
  { value: "3", label: "3 Bedrooms" },
  { value: "4", label: "4 Bedrooms" },
  { value: "5", label: "5 Bedrooms" },
  { value: "6", label: "6+ Bedrooms" },
]

const noFilters = { price: null, vibe: null, amenity: null, bedrooms: null }

export function DiscoverContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const location = searchParams.get("location")?.trim() ?? ""
  const guests = Math.max(0, parseInt(searchParams.get("guests") ?? "", 10) || 0)
  const stay = { arrival: searchParams.get("arrival") ?? "", departure: searchParams.get("departure") ?? "" }
  const hasStay = nightsBetween(stay) > 0

  const [filters, setFilters] = useState<Pick<EstateFilters, keyof typeof noFilters>>(noFilters)
  const [activeId, setActiveId] = useState<string | null>(null)

  const results = useMemo(() => filterEstates(estates, { location, guests, ...filters }), [location, guests, filters])

  const searchSummary = [
    location && `“${location}”`,
    hasStay && formatStay(stay),
    guests > 0 && pluralize(guests, "guest"),
  ].filter(Boolean)
  const canClear = searchSummary.length > 0 || Object.values(filters).some(Boolean)

  const clearAll = () => {
    setFilters(noFilters)
    if (searchParams.size > 0) router.replace("/discover", { scroll: false })
  }

  // Carry the dates and guests over to the booking card.
  const hrefFor = (estate: Estate) => {
    const params = new URLSearchParams()
    if (hasStay) {
      params.set("arrival", stay.arrival)
      params.set("departure", stay.departure)
    }
    if (guests > 0) params.set("guests", String(guests))
    return `/estate/${estate.id}${params.size > 0 ? `?${params}` : ""}`
  }

  return (
    <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
      <div className="flex flex-col gap-5 border-b border-border py-6 lg:flex-row lg:items-center lg:justify-between">
        <div aria-live="polite">
          <p className="font-serif text-lg text-foreground">
            Showing <span className="font-medium text-gold">{results.length}</span> exceptional{" "}
            {results.length === 1 ? "estate" : "estates"}
          </p>
          {searchSummary.length > 0 && (
            <p className="mt-1 text-xs text-muted-foreground">{searchSummary.join(" · ")}</p>
          )}
        </div>
        <div className="relative flex flex-wrap gap-3">
          <FilterDropdown
            label="Price Range"
            allLabel="All Prices"
            options={priceOptions}
            value={filters.price ?? null}
            onChange={(price) => setFilters((f) => ({ ...f, price }))}
          />
          <FilterDropdown
            label="Vibe / Type"
            allLabel="All Vibes"
            options={vibeOptions}
            value={filters.vibe ?? null}
            onChange={(vibe) => setFilters((f) => ({ ...f, vibe }))}
          />
          <FilterDropdown
            label="Amenities"
            allLabel="All Amenities"
            options={amenityOptions}
            value={filters.amenity ?? null}
            onChange={(amenity) => setFilters((f) => ({ ...f, amenity }))}
          />
          <FilterDropdown
            label="Bedrooms"
            allLabel="All Bedrooms"
            options={bedroomOptions}
            value={filters.bedrooms ?? null}
            onChange={(bedrooms) => setFilters((f) => ({ ...f, bedrooms }))}
          />
          {canClear && (
            <button
              type="button"
              onClick={clearAll}
              className="cursor-pointer rounded-full border border-gold/45 bg-gold/5 px-5 py-2.5 text-xs uppercase tracking-[0.15em] text-gold transition-colors hover:bg-gold/15"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-10 py-10 lg:flex-row">
        <div className="flex flex-col gap-12 lg:w-[58%]">
          {results.map((estate, i) => (
            <PropertyCard
              key={estate.id}
              estate={estate}
              href={hrefFor(estate)}
              preload={i === 0}
              onActiveChange={(active) => setActiveId(active ? estate.id : null)}
            />
          ))}
          {results.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-border bg-card px-8 py-16 text-center">
              <h2 className="font-serif text-xl text-foreground">No estates match your search</h2>
              <p className="mt-2 text-sm text-muted-foreground">Clear it to see every estate again.</p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 cursor-pointer rounded-sm bg-foreground px-6 py-3 text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-gold"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        <aside className="lg:w-[42%]">
          <div className="lg:sticky lg:top-28">
            <MapPanel estates={results} activeId={activeId} onActiveChange={setActiveId} hrefFor={hrefFor} />
          </div>
        </aside>
      </div>
    </div>
  )
}
