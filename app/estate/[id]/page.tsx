import { Suspense } from "react"
import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { MapPin } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BookingCard } from "@/components/booking-card"
import { EstateFeatures } from "@/components/estate-features"
import { estates, getEstate, maxGuests } from "@/lib/data"

export function generateStaticParams() {
  return estates.map((e) => ({ id: e.id }))
}

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const estate = getEstate((await params).id)
  if (!estate) return {}
  return {
    title: `${estate.name}, ${estate.location}`,
    description: estate.blurb,
    alternates: { canonical: `/estate/${estate.id}` },
  }
}

export default async function EstatePage({ params }: Props) {
  const estate = getEstate((await params).id)
  if (!estate) notFound()

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">{estate.location}</p>
        <h1 className="mt-3 font-serif text-4xl text-foreground lg:text-6xl">{estate.name}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {estate.bedrooms} Bedrooms &middot; {estate.highlight} &middot; Sleeps {maxGuests(estate)}
        </p>
      </div>

      {/* Gallery */}
      <section className="mx-auto mt-8 max-w-7xl px-6 lg:px-10">
        <div className="grid gap-3 lg:h-[640px] lg:grid-cols-2 lg:grid-rows-2">
          {estate.gallery.map((photo, i) => (
            <div
              key={photo.src}
              className={`relative overflow-hidden rounded-sm ${i === 0 ? "h-96 lg:row-span-2 lg:h-auto" : "h-64 lg:h-auto"}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload={i === 0}
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Split layout */}
      <section className="mx-auto mt-16 max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-3xl text-foreground">The Estate</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{estate.blurb}</p>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Conceived as a dialogue between architecture and landscape, every threshold has been
              composed to frame light, water, and horizon. Interiors layer natural stone, oiled
              timber, and bespoke furnishings into a calm, tactile whole — a residence designed to
              be lived in slowly.
            </p>

            <div className="mt-12 border-t border-border pt-10">
              <h3 className="font-serif text-2xl text-foreground">Estate Curations</h3>
              <EstateFeatures features={estate.features} />
            </div>
          </div>

          <div className="lg:col-span-4">
            <Suspense fallback={<div className="h-[480px] rounded-sm border border-border bg-card" />}>
              <BookingCard id={estate.id} price={estate.price} maxGuests={maxGuests(estate)} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Neighborhood narrative */}
      <section className="mx-auto mt-24 max-w-7xl px-6 pb-24 lg:px-10">
        <div className="border-t border-border pt-12">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">The Neighborhood</p>
          <h2 className="mt-4 max-w-xl font-serif text-3xl text-foreground lg:text-4xl">
            Private highlights, within a short reach.
          </h2>
        </div>

        <div className="mt-10 grid gap-3 lg:grid-cols-3">
          <div className="relative h-80 overflow-hidden rounded-sm lg:col-span-2 lg:h-[480px]">
            <Image
              src={estate.image}
              alt={`${estate.name}, ${estate.location}`}
              fill
              sizes="(min-width: 1280px) 800px, (min-width: 1024px) 66vw, 100vw"
              className="object-cover grayscale"
            />
            <div className="absolute inset-0 bg-foreground/10" />
            <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs text-foreground shadow">
              <MapPin className="size-3.5 text-gold" /> {estate.location}
            </span>
          </div>
          <ul className="flex flex-col justify-center gap-6 rounded-sm border border-border bg-card p-8">
            {estate.neighborhood.map((n) => (
              <li key={n.label} className="border-b border-border pb-5 last:border-0 last:pb-0">
                <p className="font-serif text-lg text-foreground">{n.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{n.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
