"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "Destinations", href: "/discover" },
  { label: "Editorial", href: "/#collections" },
  { label: "The Experience", href: "/#experience" },
]

export function SiteHeader({ variant = "transparent" }: { variant?: "transparent" | "solid" }) {
  const [open, setOpen] = useState(false)

  return (
    <header
      className={
        variant === "transparent"
          ? "absolute inset-x-0 top-0 z-50"
          : "sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link
          href="/"
          className={`font-serif text-xl tracking-[0.25em] ${
            variant === "transparent" ? "text-background" : "text-foreground"
          }`}
        >
          AURA VILLA
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                variant === "transparent"
                  ? "text-background/80 hover:text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/discover"
            className={`hidden rounded-sm border px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-all duration-300 md:inline-block ${
              variant === "transparent"
                ? "border-background/40 text-background hover:bg-background hover:text-foreground"
                : "border-foreground/30 text-foreground hover:bg-foreground hover:text-background"
            }`}
          >
            Request Stay
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className={`md:hidden ${variant === "transparent" ? "text-background" : "text-foreground"}`}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-5">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/discover"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-sm border border-foreground/30 px-5 py-3 text-center text-xs uppercase tracking-[0.2em] text-foreground"
            >
              Request Stay
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
