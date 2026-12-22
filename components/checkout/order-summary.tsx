import Image from "next/image"
import { ShieldCheck } from "lucide-react"
import { formatPrice, formatStay, pluralize, type quote, type Stay } from "@/lib/booking"
import type { addons, Estate } from "@/lib/data"

export function OrderSummary({
  estate,
  stay,
  nights,
  guests,
  extras,
  totals,
}: {
  estate: Estate
  stay: Stay
  nights: number
  guests: number
  extras: typeof addons
  totals: ReturnType<typeof quote>
}) {
  return (
    <>
      <div className="overflow-hidden rounded-sm border border-border bg-card">
        <div className="flex gap-4 p-5">
          <Image
            src={estate.image}
            alt=""
            width={96}
            height={96}
            className="size-24 shrink-0 rounded-sm object-cover"
          />
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-gold">{estate.location}</p>
            <p className="mt-1 font-serif text-xl text-foreground">{estate.name}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {formatStay(stay)}
              <br />
              {pluralize(guests, "guest")}
            </p>
          </div>
        </div>
        <dl className="space-y-3 border-t border-border p-5 text-sm">
          <Row label={`${formatPrice(estate.price)} × ${pluralize(nights, "night")}`} value={totals.subtotal} />
          <Row label="Concierge service" value={totals.service} />
          {extras.map((extra) => (
            <Row key={extra.id} label={extra.title} value={extra.price} />
          ))}
          <div className="flex items-baseline justify-between border-t border-border pt-4">
            <dt className="font-serif text-lg text-foreground">Total</dt>
            <dd className="font-serif text-2xl text-gold">{formatPrice(totals.total)}</dd>
          </div>
        </dl>
      </div>
      <div className="mt-5 flex items-center gap-3 rounded-sm border border-gold/30 bg-gold/5 p-4">
        <ShieldCheck className="size-5 shrink-0 text-gold" />
        <p className="text-xs leading-relaxed text-muted-foreground">
          Demo checkout. Your details stay in this browser tab and are never sent.
        </p>
      </div>
    </>
  )
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="shrink-0 text-foreground">{formatPrice(value)}</dd>
    </div>
  )
}
