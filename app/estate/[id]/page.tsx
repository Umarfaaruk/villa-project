import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BookingCard } from "@/components/booking-card"
import { estates } from "@/lib/data"
import { Wine, Plane, Waves, Trees, Dumbbell, Flame, MapPin } from "lucide-react"

const curations = [
  { icon: Wine, label: "Cellar & Sommelier" },
  { icon: Plane, label: "Private Heli-pad" },
  { icon: Waves, label: "Infinity Pool" },
  { icon: Trees, label: "Botanical Grounds" },
  { icon: Dumbbell, label: "Wellness Spa" },
  { icon: Flame, label: "Outdoor Fire Lounge" },
]

const neighborhood = [
  { label: "Private Cove Beach", detail: "4 min by estate car" },
  { label: "Two-Michelin-Star Dining", detail: "Chef&apos;s table on request" },
  { label: "Historic Old Town", detail: "Curated walking tour" },
  { label: "Coastal Marina", detail: "Yacht charter departure" },
]

export function generateStaticParams() {
  return estates.map((e) => ({ id: e.id }))
}

export default async function EstatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const estate = estates.find((e) => e.id === id)
  if (!estate) notFound()

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader variant="solid" />

      <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">{estate.location}</p>
        <h1 className="mt-3 font-serif text-4xl text-foreground lg:text-6xl">{estate.name}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {estate.bedrooms} Bedrooms &middot; {estate.highlight} &middot; Sleeps {estate.bedrooms * 2}
        </p>
      </div>

      {/* Gallery */}
      <section className="mx-auto mt-8 max-w-7xl px-6 lg:px-10">
        <div className="grid gap-3 lg:grid-cols-4 lg:grid-rows-2">
          <div className="overflow-hidden rounded-sm lg:col-span-2 lg:row-span-2">
            <img
              src={estate.gallery[0] || "/placeholder.svg"}
              alt={`${estate.name} facade`}
              className="size-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-sm lg:col-span-2">
            <img
              src={estate.gallery[1] || "/placeholder.svg"}
              alt={`${estate.name} interior`}
              className="h-64 w-full object-cover lg:h-full"
            />
          </div>
          <div className="overflow-hidden rounded-sm lg:col-span-2">
            <img
              src={estate.gallery[2] || "/placeholder.svg"}
              alt={`${estate.name} deck`}
              className="h-64 w-full object-cover lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* Split layout */}
      <section className="mx-auto mt-16 max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left 65% */}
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
              <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {curations.map((c) => (
                  <div key={c.label} className="flex items-center gap-4">
                    <span className="flex size-11 items-center justify-center rounded-full border border-gold/40 text-gold">
                      <c.icon className="size-5" strokeWidth={1.5} />
                    </span>
                    <span className="text-sm text-foreground">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 35% */}
          <div className="lg:col-span-4">
            <BookingCard id={estate.id} price={estate.price} />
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
          <div className="relative overflow-hidden rounded-sm lg:col-span-2">
            <img
              src={estate.image || "/placeholder.svg"}
              alt={`Map of ${estate.location}`}
              className="h-80 w-full object-cover grayscale lg:h-full"
            />
            <div className="absolute inset-0 bg-foreground/10" />
            <span className="absolute left-1/3 top-1/2 flex -translate-y-full items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs text-foreground shadow">
              <MapPin className="size-3.5 text-gold" /> {estate.name}
            </span>
          </div>
          <ul className="flex flex-col justify-center gap-6 rounded-sm border border-border bg-card p-8">
            {neighborhood.map((n) => (
              <li key={n.label} className="border-b border-border pb-5 last:border-0 last:pb-0">
                <p className="font-serif text-lg text-foreground">{n.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{n.detail.replace("&apos;", "'")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
