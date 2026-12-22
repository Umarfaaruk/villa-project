import Image from "next/image"
import Link from "next/link"
import { formatPrice } from "@/lib/booking"
import type { Estate } from "@/lib/data"

export function MapPanel({
  estates,
  activeId,
  onActiveChange,
  hrefFor,
}: {
  estates: Estate[]
  activeId: string | null
  onActiveChange: (id: string | null) => void
  hrefFor: (estate: Estate) => string
}) {
  return (
    <div className="overflow-hidden rounded-sm border border-border bg-[#faf7f2]">
      {/* The aspect ratio matches the map image, so pin percentages stay on the right spot. */}
      <div className="relative aspect-[1024/700]">
        <Image
          src="/images/world-map.webp"
          alt="World map of the estates"
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover"
        />
        {estates.map((e) => {
          const active = activeId === e.id
          return (
            <Link
              key={e.id}
              href={hrefFor(e)}
              aria-label={`${e.name}, ${e.location}, ${formatPrice(e.price)} per night`}
              onMouseEnter={() => onActiveChange(e.id)}
              onMouseLeave={() => onActiveChange(null)}
              onFocus={() => onActiveChange(e.id)}
              onBlur={() => onActiveChange(null)}
              className={`absolute flex -translate-x-1/2 items-center gap-1 ${active ? "z-20" : "z-10"} ${
                e.pin.label === "above" ? "-translate-y-full flex-col" : "flex-col-reverse"
              }`}
              style={{ top: `${e.pin.top}%`, left: `${e.pin.left}%` }}
            >
              <span
                className={`rounded-full border px-2.5 py-1 text-xs font-medium shadow-sm transition-colors duration-300 ${
                  active ? "border-gold bg-foreground text-background" : "border-border bg-background text-foreground"
                }`}
              >
                {formatPrice(e.price)}
              </span>
              <span
                className={`size-2 rounded-full border border-background transition-transform ${
                  active ? "scale-150 bg-gold" : "bg-foreground"
                }`}
              />
            </Link>
          )
        })}
      </div>
      <p className="border-t border-border bg-card px-4 py-3 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
        Aura Atlas &middot; Global View
      </p>
    </div>
  )
}
