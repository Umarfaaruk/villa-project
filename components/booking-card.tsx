"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Minus, Plus } from "lucide-react"
import { useToday } from "@/hooks/use-today"
import {
  addDays,
  clampGuests,
  formatPrice,
  isBookable,
  nightsBetween,
  pluralize,
  quote,
  resolveStay,
  type Stay,
} from "@/lib/booking"

const stepperClass =
  "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground/50 disabled:pointer-events-none disabled:opacity-40"

export function BookingCard({ id, price, maxGuests }: { id: string; price: number; maxGuests: number }) {
  const router = useRouter()
  const params = useSearchParams()
  const today = useToday()

  // Until the guest edits them, the values come from the search they arrived with.
  const [editedStay, setEditedStay] = useState<Stay | null>(null)
  const [guests, setGuests] = useState(() => clampGuests(params.get("guests"), maxGuests))

  const stay = editedStay ?? resolveStay(params.get("arrival"), params.get("departure"), today)
  const nights = nightsBetween(stay)
  const bookable = today !== "" && isBookable(stay, today)
  const { subtotal, service, total } = quote(price, nights)

  const setArrival = (arrival: string) => {
    // Keep the length of the stay when the arrival moves past the departure.
    const departure = arrival && arrival >= stay.departure ? addDays(arrival, nights || 1) : stay.departure
    setEditedStay({ arrival, departure })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!bookable) return
    router.push(`/checkout?${new URLSearchParams({ estate: id, ...stay, guests: String(guests) })}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-border bg-card p-6 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.4)] lg:sticky lg:top-28"
    >
      <div className="flex items-baseline gap-2">
        <span className="font-serif text-3xl text-foreground">{formatPrice(price)}</span>
        <span className="text-sm text-muted-foreground">/ night</span>
      </div>

      <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-sm border border-border">
        <DateField
          label="Arrival"
          className="border-r border-border"
          value={stay.arrival}
          min={today}
          onChange={setArrival}
        />
        <DateField
          label="Departure"
          value={stay.departure}
          min={addDays(stay.arrival || today, 1)}
          onChange={(departure) => setEditedStay({ ...stay, departure })}
        />
        <div className="col-span-2 flex items-center justify-between border-t border-border p-4">
          <span>
            <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-gold">Guests</span>
            <span className="text-xs text-muted-foreground">Sleeps up to {maxGuests}</span>
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setGuests((g) => g - 1)}
              disabled={guests <= 1}
              className={stepperClass}
              aria-label="Remove guest"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-5 text-center text-sm text-foreground" aria-live="polite">
              {guests}
            </span>
            <button
              type="button"
              onClick={() => setGuests((g) => g + 1)}
              disabled={guests >= maxGuests}
              className={stepperClass}
              aria-label="Add guest"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      {bookable || !today ? (
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <dt>
              {formatPrice(price)} &times; {pluralize(nights, "night")}
            </dt>
            <dd className="text-foreground">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <dt>Concierge service</dt>
            <dd className="text-foreground">{formatPrice(service)}</dd>
          </div>
          <div className="flex justify-between border-t border-border pt-3 font-serif text-base text-gold">
            <dt>Estimated total</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
        </dl>
      ) : (
        <p role="alert" className="mt-6 text-center text-xs text-destructive">
          {nights > 0 ? "Arrival date must be today or later." : "Departure date must be after arrival date."}
        </p>
      )}

      <button
        type="submit"
        disabled={!bookable}
        className="mt-6 w-full cursor-pointer rounded-sm bg-foreground py-4 text-xs uppercase tracking-[0.2em] text-background transition-colors duration-300 hover:bg-gold disabled:pointer-events-none disabled:opacity-50"
      >
        Initiate Booking Inquiry
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">You will not be charged at this stage.</p>
    </form>
  )
}

function DateField({
  label,
  value,
  min,
  onChange,
  className = "",
}: {
  label: string
  value: string
  min: string
  onChange: (value: string) => void
  className?: string
}) {
  return (
    <label className={`flex min-w-0 flex-col gap-1 p-3 focus-within:bg-gold/5 ${className}`}>
      <span className="text-[0.65rem] uppercase tracking-[0.2em] text-gold">{label}</span>
      <input
        type="date"
        required
        className="w-full min-w-0 bg-transparent text-sm text-foreground focus:outline-none"
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}
