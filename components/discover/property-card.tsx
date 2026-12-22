import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { formatPrice } from "@/lib/booking"
import type { Estate } from "@/lib/data"

export function PropertyCard({
  estate,
  href,
  preload,
  onActiveChange,
}: {
  estate: Estate
  href: string
  preload: boolean
  onActiveChange: (active: boolean) => void
}) {
  return (
    <Link
      href={href}
      onMouseEnter={() => onActiveChange(true)}
      onMouseLeave={() => onActiveChange(false)}
      onFocus={() => onActiveChange(true)}
      onBlur={() => onActiveChange(false)}
      className="group block"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
        <Image
          src={estate.image}
          alt={`${estate.name} in ${estate.location}`}
          fill
          preload={preload}
          sizes="(min-width: 1600px) 880px, (min-width: 1024px) 56vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/90 px-4 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-foreground">
          {estate.location}
        </span>
      </div>
      <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-2xl text-foreground lg:text-3xl">{estate.name}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {estate.bedrooms} Bedrooms &middot; {estate.highlight} &middot; From {formatPrice(estate.price)}/night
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
