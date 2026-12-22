import Link from "next/link"

export function Logo() {
  return (
    <Link href="/" aria-label="Aura Villa home" className="group flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full border border-gold bg-gold/5 font-serif text-base font-medium text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-gold-foreground">
        A
      </span>
      <span className="whitespace-nowrap font-serif text-lg tracking-[0.25em] text-foreground transition-colors duration-300 group-hover:text-gold">
        AURA <span className="font-medium text-gold">VILLA</span>
      </span>
    </Link>
  )
}
