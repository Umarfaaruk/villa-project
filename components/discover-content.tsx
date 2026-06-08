"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { estates } from "@/lib/data"
import { ChevronDown, MapPin, ArrowRight } from "lucide-react"

export function DiscoverContent() {
  const searchParams = useSearchParams()
  const initialLocation = searchParams.get("location") || ""
  const initialGuests = searchParams.get("guests") || ""

  const [priceFilter, setPriceFilter] = useState<string>("All")
  const [vibeFilter, setVibeFilter] = useState<string>("All")
  const [amenitiesFilter, setAmenitiesFilter] = useState<string>("All")
  const [bedroomsFilter, setBedroomsFilter] = useState<string>("All")
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const [active, setActive] = useState<string | null>(null)

  const filteredEstates = useMemo(() => {
    return estates.filter((e) => {
      // 1. Location text search
      if (initialLocation) {
        const query = initialLocation.toLowerCase()
        const matchesLocation = e.location.toLowerCase().includes(query)
        const matchesName = e.name.toLowerCase().includes(query)
        const matchesBlurb = e.blurb.toLowerCase().includes(query)
        if (!matchesLocation && !matchesName && !matchesBlurb) {
          return false
        }
      }

      // 2. Guests search
      if (initialGuests) {
        const numGuests = parseInt(initialGuests, 10)
        if (!isNaN(numGuests) && e.bedrooms * 2 < numGuests) {
          return false
        }
      }

      // 3. Price Filter
      if (priceFilter !== "All") {
        if (priceFilter === "under-2000" && e.price >= 2000) return false
        if (priceFilter === "2000-2500" && (e.price < 2000 || e.price > 2500)) return false
        if (priceFilter === "over-2500" && e.price <= 2500) return false
      }

      // 4. Vibe / Type Filter
      if (vibeFilter !== "All") {
        if (vibeFilter === "beachfront" && !e.highlight.toLowerCase().includes("beach")) return false
        if (vibeFilter === "desert" && !e.highlight.toLowerCase().includes("desert")) return false
        if (vibeFilter === "zen" && !e.highlight.toLowerCase().includes("zen")) return false
        if (vibeFilter === "ski" && !e.highlight.toLowerCase().includes("ski") && !e.highlight.toLowerCase().includes("alpine")) return false
      }

      // 5. Amenities Filter
      if (amenitiesFilter !== "All") {
        if (amenitiesFilter === "beach" && !e.highlight.toLowerCase().includes("beach")) return false
        if (amenitiesFilter === "pool" && !e.highlight.toLowerCase().includes("pool")) return false
        if (amenitiesFilter === "garden" && !e.highlight.toLowerCase().includes("garden")) return false
        if (amenitiesFilter === "spa" && !e.highlight.toLowerCase().includes("spa") && !e.highlight.toLowerCase().includes("wellness")) return false
      }

      // 6. Bedrooms Filter
      if (bedroomsFilter !== "All") {
        if (bedroomsFilter === "3" && e.bedrooms !== 3) return false
        if (bedroomsFilter === "4" && e.bedrooms !== 4) return false
        if (bedroomsFilter === "5" && e.bedrooms !== 5) return false
        if (bedroomsFilter === "6" && e.bedrooms < 6) return false
      }

      return true
    })
  }, [initialLocation, initialGuests, priceFilter, vibeFilter, amenitiesFilter, bedroomsFilter])

  return (
    <div className="mx-auto max-w-[1600px] px-6 lg:px-10 relative">
      {/* Click-away overlay */}
      {activeDropdown && (
        <div 
          className="fixed inset-0 z-40 bg-transparent" 
          onClick={() => setActiveDropdown(null)} 
        />
      )}

      {/* Filter bar */}
      <div className="flex flex-col gap-5 border-b border-border py-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="font-serif text-lg text-foreground">
          Showing <span className="text-gold font-medium">{filteredEstates.length}</span> Exceptional {filteredEstates.length === 1 ? "Estate" : "Estates"} globally
          {(initialLocation || initialGuests) && (
            <span className="text-xs text-muted-foreground ml-2">
              (Filtered by search: {initialLocation && `"${initialLocation}"`}{initialGuests && `${initialLocation ? ", " : ""}${initialGuests} guests`})
            </span>
          )}
        </p>
        <div className="flex flex-wrap gap-3 z-50">
          {/* Price Range Filter */}
          <div className="relative">
            <button
              onClick={() => setActiveDropdown(activeDropdown === "price" ? null : "price")}
              type="button"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
                priceFilter !== "All"
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-border bg-card text-foreground hover:border-foreground/45"
              }`}
            >
              {priceFilter === "All" ? "Price Range" : priceFilter === "under-2000" ? "< $2,000" : priceFilter === "2000-2500" ? "$2k - $2.5k" : "> $2,500"}
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
            {activeDropdown === "price" && (
              <div className="absolute left-0 mt-2 z-50 min-w-[200px] rounded-sm border border-border bg-card p-2 shadow-xl backdrop-blur-md">
                {[
                  { label: "All Prices", value: "All" },
                  { label: "Under $2,000", value: "under-2000" },
                  { label: "$2,000 - $2,500", value: "2000-2500" },
                  { label: "Over $2,500", value: "over-2500" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setPriceFilter(opt.value)
                      setActiveDropdown(null)
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs uppercase tracking-[0.1em] hover:bg-gold/10 hover:text-gold rounded transition-colors cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Vibe / Type Filter */}
          <div className="relative">
            <button
              onClick={() => setActiveDropdown(activeDropdown === "vibe" ? null : "vibe")}
              type="button"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
                vibeFilter !== "All"
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-border bg-card text-foreground hover:border-foreground/45"
              }`}
            >
              {vibeFilter === "All" ? "Vibe / Type" : vibeFilter === "beachfront" ? "Beachfront" : vibeFilter === "desert" ? "Desert" : vibeFilter === "zen" ? "Zen" : "Ski wellness"}
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
            {activeDropdown === "vibe" && (
              <div className="absolute left-0 mt-2 z-50 min-w-[220px] rounded-sm border border-border bg-card p-2 shadow-xl backdrop-blur-md">
                {[
                  { label: "All Vibes", value: "All" },
                  { label: "Beachfront / Beach Access", value: "beachfront" },
                  { label: "Desert Courtyard", value: "desert" },
                  { label: "Zen Pavilion", value: "zen" },
                  { label: "Ski Chalet / Wellness", value: "ski" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setVibeFilter(opt.value)
                      setActiveDropdown(null)
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs uppercase tracking-[0.1em] hover:bg-gold/10 hover:text-gold rounded transition-colors cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Amenities Filter */}
          <div className="relative">
            <button
              onClick={() => setActiveDropdown(activeDropdown === "amenities" ? null : "amenities")}
              type="button"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
                amenitiesFilter !== "All"
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-border bg-card text-foreground hover:border-foreground/45"
              }`}
            >
              {amenitiesFilter === "All" ? "Amenities" : amenitiesFilter === "beach" ? "Private Beach" : amenitiesFilter === "pool" ? "Infinity Pool" : amenitiesFilter === "garden" ? "Zen Garden" : "Ski-in Spa"}
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
            {activeDropdown === "amenities" && (
              <div className="absolute left-0 mt-2 z-50 min-w-[200px] rounded-sm border border-border bg-card p-2 shadow-xl backdrop-blur-md">
                {[
                  { label: "All Amenities", value: "All" },
                  { label: "Private Beach", value: "beach" },
                  { label: "Infinity Pool", value: "pool" },
                  { label: "Zen Garden", value: "garden" },
                  { label: "Ski-in Spa / Wellness", value: "spa" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setAmenitiesFilter(opt.value)
                      setActiveDropdown(null)
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs uppercase tracking-[0.1em] hover:bg-gold/10 hover:text-gold rounded transition-colors cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Bedrooms Filter */}
          <div className="relative">
            <button
              onClick={() => setActiveDropdown(activeDropdown === "bedrooms" ? null : "bedrooms")}
              type="button"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
                bedroomsFilter !== "All"
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-border bg-card text-foreground hover:border-foreground/45"
              }`}
            >
              {bedroomsFilter === "All" ? "Bedrooms" : `${bedroomsFilter} Bedrooms`}
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
            {activeDropdown === "bedrooms" && (
              <div className="absolute left-0 mt-2 z-50 min-w-[180px] rounded-sm border border-border bg-card p-2 shadow-xl backdrop-blur-md">
                {[
                  { label: "All Bedrooms", value: "All" },
                  { label: "3 Bedrooms", value: "3" },
                  { label: "4 Bedrooms", value: "4" },
                  { label: "5 Bedrooms", value: "5" },
                  { label: "6+ Bedrooms", value: "6" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setBedroomsFilter(opt.value)
                      setActiveDropdown(null)
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs uppercase tracking-[0.1em] hover:bg-gold/10 hover:text-gold rounded transition-colors cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Reset Filters */}
          {(priceFilter !== "All" || vibeFilter !== "All" || amenitiesFilter !== "All" || bedroomsFilter !== "All") && (
            <button
              onClick={() => {
                setPriceFilter("All")
                setVibeFilter("All")
                setAmenitiesFilter("All")
                setBedroomsFilter("All")
              }}
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/5 text-gold px-5 py-2.5 text-xs uppercase tracking-[0.15em] transition-all duration-300 hover:bg-gold/10 hover:text-gold cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Split layout */}
      <div className="flex flex-col gap-10 py-10 lg:flex-row">
        {/* Left: property stream */}
        <div className="flex flex-col gap-12 lg:w-[58%]">
          {filteredEstates.length > 0 ? (
            filteredEstates.map((e) => (
              <PropertyCard
                key={e.id}
                estate={e}
                onHover={() => setActive(e.id)}
                onLeave={() => setActive(null)}
              />
            ))
          ) : (
            <div className="h-64 flex flex-col items-center justify-center border border-dashed border-border rounded-sm bg-card p-8 text-center">
              <p className="font-serif text-xl text-foreground">No estates match your filters</p>
              <p className="mt-2 text-sm text-muted-foreground">Try resetting your filters or adjusting your search parameters.</p>
              <button
                onClick={() => {
                  setPriceFilter("All")
                  setVibeFilter("All")
                  setAmenitiesFilter("All")
                  setBedroomsFilter("All")
                }}
                className="mt-6 rounded-sm bg-foreground text-background px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-background transition-colors cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

        {/* Right: fixed map */}
        <div className="lg:w-[42%]">
          <div className="sticky top-28 h-[60vh] overflow-hidden rounded-sm border border-border lg:h-[calc(100vh-9rem)]">
            <MapPanel activeId={active} onPinHover={setActive} filteredEstates={filteredEstates} />
          </div>
        </div>
      </div>
    </div>
  )
}

function PropertyCard({
  estate,
  onHover,
  onLeave,
}: {
  estate: (typeof estates)[number]
  onHover: () => void
  onLeave: () => void
}) {
  return (
    <Link
      href={`/estate/${estate.id}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="group block"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
        <img
          src={estate.image || "/placeholder.svg"}
          alt={`${estate.name} in ${estate.location}`}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/85 px-4 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-foreground backdrop-blur">
          {estate.location}
        </span>
      </div>
      <div className="mt-5 flex items-end justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl text-foreground lg:text-3xl">{estate.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {estate.bedrooms} Bedrooms &middot; {estate.highlight} &middot; From $
            {estate.price.toLocaleString()}/night
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground">
          Explore Estate
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

function MapPanel({
  activeId,
  onPinHover,
  filteredEstates,
}: {
  activeId: string | null
  onPinHover: (id: string | null) => void
  filteredEstates: typeof estates
}) {
  return (
    <div className="relative size-full bg-muted">
      {/* Desaturated stylized map backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-90"
        style={{
          backgroundColor: "oklch(0.93 0.01 80)",
          backgroundImage:
            "linear-gradient(oklch(0.88 0.012 80) 1px, transparent 1px), linear-gradient(90deg, oklch(0.88 0.012 80) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* abstract land/water shapes */}
      <div
        aria-hidden
        className="absolute -left-10 top-20 size-72 rounded-full"
        style={{ backgroundColor: "oklch(0.9 0.02 150)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-10 right-0 size-80 rounded-[40%]"
        style={{ backgroundColor: "oklch(0.89 0.025 230)" }}
      />
      <div
        aria-hidden
        className="absolute right-1/4 top-1/3 h-40 w-56 rotate-12 rounded-[45%]"
        style={{ backgroundColor: "oklch(0.91 0.02 110)" }}
      />

      {filteredEstates.map((e) => {
        const isActive = activeId === e.id
        return (
          <Link
            key={e.id}
            href={`/estate/${e.id}`}
            onMouseEnter={() => onPinHover(e.id)}
            onMouseLeave={() => onPinHover(null)}
            className="absolute z-10 -translate-x-1/2 -translate-y-full"
            style={{ top: e.pin.top, left: e.pin.left }}
          >
            <span
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium shadow-sm transition-all duration-300 ${
                isActive
                  ? "scale-110 border-gold bg-foreground text-background"
                  : "border-border bg-background text-foreground"
              }`}
            >
              <MapPin className={`size-3.5 ${isActive ? "text-gold" : "text-muted-foreground"}`} />
              ${e.price.toLocaleString()}
            </span>
          </Link>
        )
      })}

      <div className="absolute bottom-4 left-4 rounded-sm bg-background/85 px-4 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur">
        Aura Atlas &middot; Global View
      </div>
    </div>
  )
}
