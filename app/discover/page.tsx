import { Suspense } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { DiscoverContent } from "@/components/discover-content"

export default function DiscoverPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader variant="solid" />
      <div className="mx-auto max-w-[1600px] px-6 pt-12 lg:px-10">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">The Portfolio</p>
        <h1 className="mt-4 max-w-2xl text-balance font-serif text-4xl leading-tight text-foreground lg:text-5xl">
          A catalog of estates, composed like a magazine.
        </h1>
      </div>
      <Suspense fallback={<div className="h-96 flex items-center justify-center text-muted-foreground text-sm uppercase tracking-[0.2em]">Loading Aura Portfolio...</div>}>
        <DiscoverContent />
      </Suspense>
      <SiteFooter />
    </main>
  )
}
