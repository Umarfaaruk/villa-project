import { Suspense } from "react"
import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { DiscoverContent } from "@/components/discover/discover-content"

export const metadata: Metadata = {
  title: "Discover Estates",
  description: "Browse private villas by destination, price, style and amenities.",
  alternates: { canonical: "/discover" },
}

export default function DiscoverPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-[1600px] px-6 pt-12 lg:px-10">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">The Portfolio</p>
        <h1 className="mt-4 max-w-2xl text-balance font-serif text-4xl leading-tight text-foreground lg:text-5xl">
          A catalog of estates, composed like a magazine.
        </h1>
      </div>
      <Suspense
        fallback={
          <div className="flex h-96 items-center justify-center text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Loading estates…
          </div>
        }
      >
        <DiscoverContent />
      </Suspense>
      <SiteFooter />
    </main>
  )
}
