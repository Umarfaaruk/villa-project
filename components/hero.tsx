import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SearchBar } from "./search-bar"

export function Hero() {
  return (
    <section className="relative bg-background pt-12 lg:pt-16">
      <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-6 pb-28 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left dramatic image */}
        <div className="relative order-2 lg:order-1 lg:col-span-7">
          <div className="relative h-[60vh] overflow-hidden rounded-sm lg:h-[78vh]">
            <Image
              src="/images/hero-villa.png"
              alt="Architectural infinity pool villa overlooking the ocean at golden hour"
              fill
              preload
              sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-background">
              <p className="text-xs uppercase tracking-[0.3em]">Featured Estate</p>
              <p className="mt-1 font-serif text-2xl">Villa Serena, Amalfi</p>
            </div>
          </div>
        </div>

        {/* Right editorial copy */}
        <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Est. 2014 — Worldwide</p>
          <h1 className="mt-6 text-balance font-serif text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
            Immersive Escapes For The Discerning Traveler.
          </h1>
          <p className="mt-7 max-w-md text-pretty leading-relaxed text-muted-foreground">
            A privately curated portfolio of architectural estates, each accompanied by a dedicated
            concierge to compose a stay entirely your own.
          </p>
          <div className="mt-9 flex items-center gap-8">
            <Link
              href="/discover"
              className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-foreground"
            >
              Explore Collection
              <span className="flex size-10 items-center justify-center rounded-full border border-foreground/30 transition-all duration-300 group-hover:bg-foreground group-hover:text-background">
                <ArrowRight className="size-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mb-12 max-w-5xl px-6 lg:px-10">
        <SearchBar />
      </div>
    </section>
  )
}
