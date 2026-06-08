"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { estates } from "@/lib/data"
import { Check, ShieldCheck, ChevronLeft, Sparkle, Calendar, User, CreditCard, Mail, Phone, Compass } from "lucide-react"

const steps = ["Details", "Curations", "Reserve"]

const addons = [
  {
    id: "transfer",
    title: "Airport Transfer via Range Rover",
    description: "Chauffeured arrival and departure in a private fleet vehicle.",
    price: 480,
  },
  {
    id: "sommelier",
    title: "In-Villa Private Sommelier Experience",
    description: "A guided tasting and curated pairings for the duration of your stay.",
    price: 1200,
  },
  {
    id: "larder",
    title: "Pre-stocked Larder & Fine Wines",
    description: "Your kitchen and cellar stocked to a bespoke preference list on arrival.",
    price: 750,
  },
  {
    id: "chef",
    title: "Dedicated Private Chef",
    description: "A personal culinary director for daily breakfast and evening service.",
    price: 2100,
  },
]

const inputClass =
  "w-full rounded-sm border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-all focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-2 block text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
      {children}
    </span>
  )
}

export function CheckoutContent() {
  const params = useSearchParams()
  const estateId = params.get("estate")
  const estate = estates.find((e) => e.id === estateId) ?? estates[0]

  // Parse parameters from booking card
  const paramArrival = params.get("arrival") || "2026-07-12"
  const paramDeparture = params.get("departure") || "2026-07-17"
  const paramGuests = params.get("guests") || "2"

  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<string[]>(["transfer"])

  // Dynamic user data states
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [passport, setPassport] = useState("")
  const [requests, setRequests] = useState("")
  
  // Payment states
  const [cardName, setCardName] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCVC, setCardCVC] = useState("")
  const [billingAddress, setBillingAddress] = useState("")

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [reservationCode] = useState(() => `AV-2026-${Math.random().toString(36).substring(2, 6).toUpperCase()}`)

  // Calculate nights
  const nights = useMemo(() => {
    const arrDate = new Date(paramArrival)
    const depDate = new Date(paramDeparture)
    if (isNaN(arrDate.getTime()) || isNaN(depDate.getTime())) return 5
    const diffTime = depDate.getTime() - arrDate.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 5
  }, [paramArrival, paramDeparture])

  // Formatted date string (e.g. Jul 12 — Jul 17)
  const formattedDates = useMemo(() => {
    const arrDate = new Date(paramArrival)
    const depDate = new Date(paramDeparture)
    if (isNaN(arrDate.getTime()) || isNaN(depDate.getTime())) return "Jul 12 — Jul 17"
    const options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" }
    return `${arrDate.toLocaleDateString("en-US", options)} — ${depDate.toLocaleDateString("en-US", options)}`
  }, [paramArrival, paramDeparture])

  const subtotal = estate.price * nights
  const service = Math.round(subtotal * 0.12)
  const addonTotal = addons
    .filter((a) => selected.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0)
  const total = subtotal + service + addonTotal

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const handleConfirmRequest = () => {
    // Basic verification of inputs
    if (step === 0 && (!firstName.trim() || !lastName.trim() || !email.trim())) {
      alert("Please fill in your first name, last name, and email.")
      return
    }
    if (step === 2 && (!cardName.trim() || !cardNumber.trim() || !cardExpiry.trim() || !cardCVC.trim())) {
      alert("Please complete the payment details.")
      return
    }
    
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="dark min-h-screen bg-background text-foreground flex items-center justify-center py-16 px-6">
        <div className="max-w-2xl w-full border border-border bg-card rounded-sm p-8 md:p-12 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
          <div className="flex flex-col items-center text-center">
            <span className="flex size-16 items-center justify-center rounded-full border border-gold bg-gold/10 text-gold mb-6 animate-pulse">
              <Check className="size-8" strokeWidth={2} />
            </span>
            <p className="text-xs uppercase tracking-[0.35em] text-gold font-medium">stay requested</p>
            <h1 className="mt-3 font-serif text-3xl md:text-4xl text-foreground">Awaiting Concierge Design</h1>
            <p className="mt-4 text-sm text-muted-foreground max-w-md leading-relaxed">
              Your inquiry has been submitted. A dedicated concierge has been assigned to compose your itinerary.
            </p>
            
            <div className="mt-8 py-2 px-6 border border-gold/30 bg-gold/5 rounded-full text-xs uppercase tracking-[0.2em] text-gold">
              Code: {reservationCode}
            </div>
          </div>

          <div className="mt-10 border-t border-border pt-8">
            <h3 className="font-serif text-xl text-foreground mb-4">Reservation Summary</h3>
            <div className="grid gap-4 sm:grid-cols-2 text-sm">
              <div className="flex items-center gap-3">
                <Compass className="size-4 text-gold shrink-0" />
                <span><strong className="text-muted-foreground font-normal">Estate:</strong> {estate.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="size-4 text-gold shrink-0" />
                <span><strong className="text-muted-foreground font-normal">Dates:</strong> {formattedDates} ({nights} nights)</span>
              </div>
              <div className="flex items-center gap-3">
                <User className="size-4 text-gold shrink-0" />
                <span><strong className="text-muted-foreground font-normal">Guests:</strong> {paramGuests} guests</span>
              </div>
              <div className="flex items-center gap-3">
                <CreditCard className="size-4 text-gold shrink-0" />
                <span><strong className="text-muted-foreground font-normal">Deposit (20%):</strong> ${Math.round(total * 0.2).toLocaleString()}</span>
              </div>
            </div>
            
            {selected.length > 0 && (
              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.2em] text-gold mb-2">Selected Curations</p>
                <ul className="list-inside list-disc text-sm text-muted-foreground space-y-1">
                  {addons.filter(a => selected.includes(a.id)).map(a => (
                    <li key={a.id}>{a.title}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-10 border-t border-border pt-8 text-center text-xs text-muted-foreground leading-relaxed">
            <p>
              A reservation notification has been dispatched to <span className="text-foreground">{email || "your email"}</span>. 
              Our concierge will contact you by phone or email within the hour to refine your arrangements and complete your booking.
            </p>
            
            <Link 
              href="/"
              className="mt-8 inline-block rounded-sm bg-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-gold hover:text-gold-foreground cursor-pointer"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-12 lg:px-10 lg:py-16">
        {/* Left: order summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-10">
            <Link
              href={`/estate/${estate.id}`}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
            >
              <ChevronLeft className="size-4" /> Back to estate
            </Link>

            <div className="mt-6 overflow-hidden rounded-sm border border-border bg-card">
              <div className="flex gap-4 p-5">
                <img
                  src={estate.image || "/placeholder.svg"}
                  alt={estate.name}
                  className="size-24 rounded-sm object-cover"
                />
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.2em] text-gold">
                    {estate.location}
                  </p>
                  <h2 className="mt-1 font-serif text-xl text-foreground">{estate.name}</h2>
                  <p className="mt-2 text-xs text-muted-foreground">{formattedDates} &middot; {paramGuests} guests</p>
                </div>
              </div>

              <dl className="space-y-3 border-t border-border p-5 text-sm">
                <Row label={`$${estate.price.toLocaleString()} × ${nights} ${nights === 1 ? "night" : "nights"}`} value={subtotal} />
                <Row label="Concierge service" value={service} />
                {addons
                  .filter((a) => selected.includes(a.id))
                  .map((a) => (
                    <Row key={a.id} label={a.title} value={a.price} muted />
                  ))}
                <div className="flex items-baseline justify-between border-t border-border pt-4">
                  <dt className="font-serif text-lg text-foreground">Total</dt>
                  <dd className="font-serif text-2xl text-gold">${total.toLocaleString()}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-sm border border-gold/30 bg-gold/5 p-4">
              <ShieldCheck className="size-5 shrink-0 text-gold" />
              <p className="text-xs leading-relaxed text-muted-foreground">
                Your dedicated concierge is assigned. Every transaction is encrypted and protected.
              </p>
            </div>
          </div>
        </aside>

        {/* Right: form */}
        <section className="lg:col-span-7">
          {/* Progress */}
          <div className="flex items-center gap-4">
            {steps.map((label, i) => (
              <div key={label} className="flex flex-1 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  className="flex items-center gap-3 text-left cursor-pointer"
                >
                  <span
                    className={`flex size-8 items-center justify-center rounded-full border text-xs transition-colors ${
                      i <= step
                        ? "border-gold bg-gold text-gold-foreground"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {i < step ? <Check className="size-4" /> : `0${i + 1}`}
                  </span>
                  <span
                    className={`text-xs uppercase tracking-[0.18em] ${
                      i <= step ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {label}
                  </span>
                </button>
                {i < steps.length - 1 && (
                  <span className={`h-px flex-1 ${i < step ? "bg-gold" : "bg-border"}`} />
                )}
              </div>
            ))}
          </div>

          <div className="mt-10">
            {step === 0 && (
              <DetailsStep 
                firstName={firstName} setFirstName={setFirstName}
                lastName={lastName} setLastName={setLastName}
                email={email} setEmail={setEmail}
                phone={phone} setPhone={setPhone}
                passport={passport} setPassport={setPassport}
                requests={requests} setRequests={setRequests}
              />
            )}
            {step === 1 && (
              <CurationsStep selected={selected} toggle={toggle} />
            )}
            {step === 2 && (
              <ReserveStep 
                total={total}
                cardName={cardName} setCardName={setCardName}
                cardNumber={cardNumber} setCardNumber={setCardNumber}
                cardExpiry={cardExpiry} setCardExpiry={setCardExpiry}
                cardCVC={cardCVC} setCardCVC={setCardCVC}
                billingAddress={billingAddress} setBillingAddress={setBillingAddress}
              />
            )}
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
              >
                Previous
              </button>
            ) : (
              <span />
            )}

            {step < 2 ? (
              <button
                type="button"
                onClick={() => {
                  if (step === 0 && (!firstName.trim() || !lastName.trim() || !email.trim())) {
                    alert("Please fill in your name and email address.")
                    return
                  }
                  setStep((s) => s + 1)
                }}
                className="rounded-sm bg-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-gold hover:text-gold-foreground cursor-pointer"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmRequest}
                className="group relative overflow-hidden rounded-sm bg-gold px-10 py-4 text-xs uppercase tracking-[0.2em] text-gold-foreground shadow-[0_0_30px_-5px] shadow-gold/60 transition-all hover:shadow-[0_0_45px_0px] hover:shadow-gold/70 cursor-pointer"
              >
                <span className="relative flex items-center gap-2">
                  <Sparkle className="size-4" /> Confirm Reservation Request
                </span>
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

function Row({ label, value, muted }: { label: string; value: number; muted?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className={muted ? "text-muted-foreground text-xs" : "text-muted-foreground"}>{label}</dt>
      <dd className="shrink-0 text-foreground">${value.toLocaleString()}</dd>
    </div>
  )
}

function DetailsStep({
  firstName, setFirstName,
  lastName, setLastName,
  email, setEmail,
  phone, setPhone,
  passport, setPassport,
  requests, setRequests
}: {
  firstName: string; setFirstName: (v: string) => void
  lastName: string; setLastName: (v: string) => void
  email: string; setEmail: (v: string) => void
  phone: string; setPhone: (v: string) => void
  passport: string; setPassport: (v: string) => void
  requests: string; setRequests: (v: string) => void
}) {
  return (
    <div>
      <h2 className="font-serif text-3xl text-foreground">Guest Details</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Required for arrival arrangements and your dedicated concierge.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label>
          <FieldLabel>First Name</FieldLabel>
          <input 
            className={inputClass} 
            placeholder="Eleanor" 
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </label>
        <label>
          <FieldLabel>Last Name</FieldLabel>
          <input 
            className={inputClass} 
            placeholder="Whitmore" 
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </label>
        <label>
          <FieldLabel>Email</FieldLabel>
          <input 
            type="email" 
            className={inputClass} 
            placeholder="you@example.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          <FieldLabel>Phone</FieldLabel>
          <input 
            type="tel" 
            className={inputClass} 
            placeholder="+1 (555) 000-0000" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>
        <label className="sm:col-span-2">
          <FieldLabel>Passport Number</FieldLabel>
          <input 
            className={inputClass} 
            placeholder="For international arrival verification" 
            value={passport}
            onChange={(e) => setPassport(e.target.value)}
          />
        </label>
        <label className="sm:col-span-2">
          <FieldLabel>Special Requests</FieldLabel>
          <textarea
            rows={3}
            className={inputClass + " resize-none"}
            placeholder="Dietary preferences, celebrations, accessibility needs…"
            value={requests}
            onChange={(e) => setRequests(e.target.value)}
          />
        </label>
      </div>
    </div>
  )
}

function CurationsStep({
  selected,
  toggle,
}: {
  selected: string[]
  toggle: (id: string) => void
}) {
  return (
    <div>
      <h2 className="font-serif text-3xl text-foreground">Curate Your Stay</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Optional experiences arranged exclusively for your reservation.
      </p>
      <div className="mt-8 space-y-4">
        {addons.map((a) => {
          const active = selected.includes(a.id)
          return (
            <button
              key={a.id}
              type="button"
              onClick={() => toggle(a.id)}
              className={`flex w-full items-start gap-4 rounded-sm border p-5 text-left transition-all duration-300 cursor-pointer ${
                active ? "border-gold bg-gold/5" : "border-border bg-card hover:border-foreground/30"
              }`}
            >
              <span
                className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                  active ? "border-gold bg-gold text-gold-foreground" : "border-muted-foreground"
                }`}
              >
                {active && <Check className="size-3.5" />}
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className="font-serif text-lg text-foreground">{a.title}</span>
                  <span className="shrink-0 text-sm text-gold font-medium">+${a.price.toLocaleString()}</span>
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{a.description}</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ReserveStep({ 
  total,
  cardName, setCardName,
  cardNumber, setCardNumber,
  cardExpiry, setCardExpiry,
  cardCVC, setCardCVC,
  billingAddress, setBillingAddress
}: { 
  total: number
  cardName: string; setCardName: (v: string) => void
  cardNumber: string; setCardNumber: (v: string) => void
  cardExpiry: string; setCardExpiry: (v: string) => void
  cardCVC: string; setCardCVC: (v: string) => void
  billingAddress: string; setBillingAddress: (v: string) => void
}) {
  return (
    <div>
      <h2 className="font-serif text-3xl text-foreground">Payment & Reservation</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        A 20% deposit secures your dates. The balance is settled with your concierge.
      </p>
      <div className="mt-8 grid gap-5">
        <label>
          <FieldLabel>Cardholder Name</FieldLabel>
          <input 
            className={inputClass} 
            placeholder="Eleanor Whitmore" 
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
          />
        </label>
        <label>
          <FieldLabel>Card Number</FieldLabel>
          <input 
            className={inputClass} 
            placeholder="0000 0000 0000 0000" 
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
        </label>
        <div className="grid grid-cols-2 gap-5">
          <label>
            <FieldLabel>Expiry</FieldLabel>
            <input 
              className={inputClass} 
              placeholder="MM / YY" 
              value={cardExpiry}
              onChange={(e) => setCardExpiry(e.target.value)}
            />
          </label>
          <label>
            <FieldLabel>CVC</FieldLabel>
            <input 
              className={inputClass} 
              placeholder="123" 
              value={cardCVC}
              onChange={(e) => setCardCVC(e.target.value)}
            />
          </label>
        </div>
        <label>
          <FieldLabel>Billing Address</FieldLabel>
          <input 
            className={inputClass} 
            placeholder="Street, City, Country" 
            value={billingAddress}
            onChange={(e) => setBillingAddress(e.target.value)}
          />
        </label>
      </div>
      <div className="mt-6 flex items-baseline justify-between rounded-sm border border-border bg-card px-5 py-4">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Due Today</span>
        <span className="font-serif text-2xl text-gold font-medium">
          ${Math.round(total * 0.2).toLocaleString()}
        </span>
      </div>
    </div>
  )
}
