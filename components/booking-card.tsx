"use client"

import { useRouter } from "next/navigation"
import { useState, useMemo } from "react"
import { Minus, Plus } from "lucide-react"

export function BookingCard({ id, price }: { id: string; price: number }) {
  const router = useRouter()
  const [guests, setGuests] = useState(2)
  const [arrival, setArrival] = useState("2026-07-12")
  const [departure, setDeparture] = useState("2026-07-17")

  const nights = useMemo(() => {
    const arrDate = new Date(arrival)
    const depDate = new Date(departure)
    if (isNaN(arrDate.getTime()) || isNaN(depDate.getTime())) return 0
    const diffTime = depDate.getTime() - arrDate.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 0
  }, [arrival, departure])

  const subtotal = price * nights
  const service = Math.round(subtotal * 0.12)
  const total = subtotal + service

  return (
    <div className="sticky top-28 rounded-sm border border-border bg-card p-7 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.4)]">
      <div className="flex items-baseline gap-2">
        <span className="font-serif text-3xl text-foreground">${price.toLocaleString()}</span>
        <span className="text-sm text-muted-foreground">/ night</span>
      </div>

      <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-sm border border-border">
        <label className="flex flex-col gap-1 border-r border-border p-4">
          <span className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">Arrival</span>
          <input
            type="date"
            className="bg-transparent text-sm text-foreground focus:outline-none"
            value={arrival}
            onChange={(e) => setArrival(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1 p-4">
          <span className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">Departure</span>
          <input
            type="date"
            className="bg-transparent text-sm text-foreground focus:outline-none"
            value={departure}
            onChange={(e) => setDeparture(e.target.value)}
          />
        </label>
        <div className="col-span-2 flex items-center justify-between border-t border-border p-4">
          <span className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">Guests</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              className="flex size-7 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground/50 cursor-pointer"
              aria-label="Remove guest"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-5 text-center text-sm text-foreground">{guests}</span>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(14, g + 1))}
              className="flex size-7 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground/50 cursor-pointer"
              aria-label="Add guest"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      {nights > 0 ? (
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <dt>
              ${price.toLocaleString()} &times; {nights} {nights === 1 ? "night" : "nights"}
            </dt>
            <dd className="text-foreground">${subtotal.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <dt>Concierge service</dt>
            <dd className="text-foreground">${service.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between border-t border-border pt-3 font-serif text-base text-gold">
            <dt>Estimated total</dt>
            <dd>${total.toLocaleString()}</dd>
          </div>
        </dl>
      ) : (
        <p className="mt-6 text-xs text-destructive text-center">
          Departure date must be after arrival date.
        </p>
      )}

      <button
        type="button"
        disabled={nights <= 0}
        onClick={() => router.push(`/checkout?estate=${id}&arrival=${arrival}&departure=${departure}&guests=${guests}`)}
        className="mt-6 w-full rounded-sm bg-foreground py-4 text-xs uppercase tracking-[0.25em] text-background transition-colors duration-300 hover:bg-gold disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
      >
        Initiate Booking Inquiry
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        You will not be charged at this stage.
      </p>
    </div>
  )
}
