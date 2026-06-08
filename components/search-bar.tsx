"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { ArrowRight } from "lucide-react"

export function SearchBar() {
  const router = useRouter()
  const [location, setLocation] = useState("")
  const [dates, setDates] = useState("")
  const [guests, setGuests] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (location.trim()) params.set("location", location.trim())
    if (dates.trim()) params.set("dates", dates.trim())
    if (guests.trim()) params.set("guests", guests.trim())
    
    router.push(`/discover?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 rounded-sm border border-border bg-background/70 p-3 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:flex-row sm:items-center sm:rounded-full sm:p-2"
    >
      <Field 
        label="Where to?" 
        placeholder="Search destinations" 
        value={location}
        onChange={setLocation}
      />
      <Divider />
      <Field 
        label="Dates" 
        placeholder="Add dates" 
        value={dates}
        onChange={setDates}
      />
      <Divider />
      <Field 
        label="Guests" 
        placeholder="Add guests" 
        value={guests}
        onChange={setGuests}
        type="number"
        min={1}
      />
      <button
        type="submit"
        aria-label="Search estates"
        className="flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-4 text-background transition-all duration-300 hover:bg-gold sm:size-14 sm:p-0 cursor-pointer"
      >
        <span className="text-xs uppercase tracking-[0.2em] sm:hidden">Search</span>
        <ArrowRight className="size-5" />
      </button>
    </form>
  )
}

function Field({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  type = "text",
  min
}: { 
  label: string
  placeholder: string 
  value: string
  onChange: (val: string) => void
  type?: string
  min?: number
}) {
  return (
    <div className="flex flex-1 flex-col px-5 py-2">
      <span className="text-[0.65rem] uppercase tracking-[0.2em] text-gold">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        min={min}
        className="mt-1 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
      />
    </div>
  )
}

function Divider() {
  return <span className="hidden h-8 w-px bg-border sm:block" />
}
