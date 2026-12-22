import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto flex max-w-7xl flex-col items-start px-6 py-32 lg:px-10">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">404</p>
        <h1 className="mt-4 font-serif text-4xl text-foreground lg:text-5xl">This page has checked out.</h1>
        <p className="mt-4 text-muted-foreground">The link may be old or mistyped.</p>
        <Link
          href="/discover"
          className="mt-8 rounded-sm bg-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-gold"
        >
          View all estates
        </Link>
      </div>
      <SiteFooter />
    </main>
  )
}
