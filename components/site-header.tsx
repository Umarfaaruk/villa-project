"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "Destinations", href: "/discover" },
  { label: "Editorial", href: "/#collections" },
  { label: "The Experience", href: "/#experience" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md shadow-sm transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        {/* Luxury Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <span className="flex size-8 items-center justify-center rounded-full border border-gold bg-gold/5 text-gold font-serif text-sm transition-all duration-500 group-hover:bg-gold group-hover:text-gold-foreground font-medium">
            A
          </span>
          <span className="font-serif text-lg tracking-[0.25em] text-foreground transition-colors duration-300 group-hover:text-gold">
            AURA <span className="text-gold font-medium">VILLA</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-gold transition-colors duration-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Request Stay CTA */}
        <div className="flex items-center gap-4">
          <Link
            href="/discover"
            className="hidden rounded-sm border border-gold bg-gold/5 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-gold-foreground transition-all duration-300 md:inline-block cursor-pointer font-medium"
          >
            Request Stay
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden text-foreground hover:text-gold transition-colors cursor-pointer"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {open && (
        <div className="border-t border-border bg-background px-6 py-6 md:hidden animate-in fade-in slide-in-from-top-5 duration-300">
          <nav className="flex flex-col gap-5">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-foreground hover:text-gold transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/discover"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-sm border border-gold bg-gold/5 px-5 py-3 text-center text-xs uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-gold-foreground transition-all duration-300 cursor-pointer font-medium"
            >
              Request Stay
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
