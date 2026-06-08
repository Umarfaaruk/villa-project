import Link from "next/link"

const footerLinks = [
  {
    title: "Discover",
    links: ["Destinations", "Collections", "New Estates", "Gift of Travel"],
  },
  {
    title: "The Experience",
    links: ["Concierge", "Private Chef", "Yacht Charter", "Wellness"],
  },
  {
    title: "Company",
    links: ["Editorial", "Careers", "Press", "Contact"],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 group cursor-pointer"
            >
              <span className="flex size-9 items-center justify-center rounded-full border border-gold bg-gold/5 text-gold font-serif text-base transition-all duration-500 group-hover:bg-gold group-hover:text-gold-foreground font-medium">
                A
              </span>
              <span className="font-serif text-xl tracking-[0.25em] text-foreground transition-colors duration-300 group-hover:text-gold">
                AURA <span className="text-gold font-medium">VILLA</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A private collection of the world&apos;s most extraordinary estates, accompanied by
              service without compromise.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-3">
            {footerLinks.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs uppercase tracking-[0.2em] text-foreground">{col.title}</h4>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => {
                    let href = "/discover"
                    if (link === "Collections" || link === "Editorial") {
                      href = "/#collections"
                    } else if (
                      link === "Concierge" ||
                      link === "Private Chef" ||
                      link === "Yacht Charter" ||
                      link === "Wellness"
                    ) {
                      href = "/#experience"
                    }
                    return (
                      <li key={link}>
                        <Link
                          href={href}
                          className="text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                        >
                          {link}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs uppercase tracking-[0.18em] text-muted-foreground md:flex-row md:items-center">
          <span>&copy; {new Date().getFullYear()} Aura Villa. All rights reserved.</span>
          <div className="flex gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
