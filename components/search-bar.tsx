"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { useToday } from "@/hooks/use-today"
import { addDays } from "@/lib/booking"
import { estates } from "@/lib/data"

export function SearchBar() {
  const router = useRouter()
  const today = useToday()
  const [location, setLocation] = useState("")
  const [arrival, setArrival] = useState("")
  const [departure, setDeparture] = useState("")
  const [guests, setGuests] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (location.trim()) params.set("location", location.trim())
    if (arrival) {
      params.set("arrival", arrival)
      params.set("departure", departure || addDays(arrival, 5))
    }
    if (guests) params.set("guests", guests)
    router.push(params.size > 0 ? `/discover?${params}` : "/discover")
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 rounded-sm border border-border bg-background/70 p-3 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.45)] backdrop-blur-xl md:flex-row md:items-center md:rounded-full md:p-2"
    >
      <Field
        label="Where to?"
        placeholder="Search destinations"
        list="destinations"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <datalist id="destinations">
        {estates.map((e) => (
          <option key={e.id} value={e.location} />
        ))}
      </datalist>
      <Divider />
      <Field
        label="Arrival"
        type="date"
        min={today}
        value={arrival}
        onChange={(e) => {
          setArrival(e.target.value)
          if (departure && departure <= e.target.value) setDeparture("")
        }}
      />
      <Divider />
      <Field
        label="Departure"
        type="date"
        min={addDays(arrival || today, 1)}
        disabled={!arrival}
        value={departure}
        onChange={(e) => setDeparture(e.target.value)}
      />
      <Divider />
      <Field
        label="Guests"
        placeholder="Add guests"
        type="number"
        min={1}
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
      />
      <button
        type="submit"
        aria-label="Search estates"
        className="flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-6 py-4 text-background transition-all duration-300 hover:bg-gold md:size-14 md:p-0"
      >
        <span className="text-xs uppercase tracking-[0.2em] md:hidden">Search</span>
        <ArrowRight className="size-5" />
      </button>
    </form>
  )
}

function Field({ label, ...input }: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className="flex min-w-0 flex-1 flex-col rounded-full px-5 py-2 transition-colors focus-within:bg-gold/10">
      <span className="text-[0.65rem] uppercase tracking-[0.2em] text-gold">{label}</span>
      <input
        className="mt-1 h-5 w-full min-w-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50"
        {...input}
      />
    </label>
  )
}

function Divider() {
  return <span aria-hidden className="hidden h-8 w-px shrink-0 bg-border md:block" />
}
