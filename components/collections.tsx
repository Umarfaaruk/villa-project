import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { pluralize } from "@/lib/booking"
import { collections, estates } from "@/lib/data"
import { filterEstates } from "@/lib/search"

export function Collections() {
  return (
    <section id="collections" className="scroll-mt-20 bg-background py-28 pt-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Curated Collections</p>
            <h2 className="mt-5 max-w-xl text-balance font-serif text-4xl leading-tight text-foreground lg:text-5xl">
              Destinations chosen for the few, not the many.
            </h2>
          </div>
          <Link
            href="/discover"
            className="text-sm uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            View all destinations
          </Link>
        </div>

        <div className="mt-14 grid auto-rows-[280px] grid-cols-1 gap-5 md:grid-cols-2 lg:auto-rows-[300px]">
          {collections.map((c, i) => (
            <Link
              key={c.name}
              href={`/discover?location=${c.query}`}
              className={`group relative overflow-hidden rounded-sm ${
                i === 0 ? "md:row-span-2" : ""
              }`}
            >
              <Image
                src={c.image}
                alt=""
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-background">
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.25em] text-background/90">
                    {pluralize(filterEstates(estates, { location: c.query }).length, "Estate")}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl lg:text-3xl">{c.name}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm text-background/80 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 group-focus-visible:max-h-20 group-focus-visible:opacity-100">
                    {c.description}
                  </p>
                </div>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-background/40 transition-all duration-300 group-hover:bg-background group-hover:text-foreground">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
