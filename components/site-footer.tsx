import Link from "next/link"
import { Logo } from "@/components/logo"
import { collections } from "@/lib/data"

const footerLinks = [
  {
    title: "Discover",
    links: [
      { label: "All Estates", href: "/discover" },
      { label: "Collections", href: "/#collections" },
      { label: "The Experience", href: "/#experience" },
    ],
  },
  {
    title: "Destinations",
    links: collections.map((c) => ({ label: c.name, href: `/discover?location=${c.query}` })),
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A private collection of the world&apos;s most extraordinary estates, accompanied by service without
              compromise.
            </p>
          </div>
          {footerLinks.map((column) => (
            <nav key={column.title} aria-label={column.title} className="md:col-span-3">
              <h2 className="text-xs uppercase tracking-[0.2em] text-foreground">{column.title}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row">
          <span>&copy; {new Date().getFullYear()} Aura Villa. All rights reserved.</span>
          <span>A concept website. The estates and bookings are fictional.</span>
        </div>
      </div>
    </footer>
  )
}
