import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/hero"
import { Collections } from "@/components/collections"
import { Services } from "@/components/services"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader variant="transparent" />
      <Hero />
      <Collections />
      <Services />
      <SiteFooter />
    </main>
  )
}
