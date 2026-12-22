"use client"

import { useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Check, ChevronLeft, Sparkle } from "lucide-react"
import { Confirmation } from "@/components/checkout/confirmation"
import { OrderSummary } from "@/components/checkout/order-summary"
import { CurationsStep, DetailsStep, ReserveStep } from "@/components/checkout/steps"
import { useToday } from "@/hooks/use-today"
import { clampGuests, nightsBetween, quote, resolveStay } from "@/lib/booking"
import {
  validateGuest,
  validatePayment,
  type Errors,
  type GuestDetails,
  type PaymentDetails,
} from "@/lib/checkout"
import { addons, getEstate, maxGuests, type Estate } from "@/lib/data"

const steps = ["Details", "Curations", "Reserve"]

const emptyGuest: GuestDetails = { firstName: "", lastName: "", email: "", phone: "", passport: "", requests: "" }
const emptyPayment: PaymentDetails = { cardName: "", cardNumber: "", cardExpiry: "", cardCVC: "", billingAddress: "" }

const createCode = (today: string) =>
  `AV-${today.slice(0, 4)}-${crypto.randomUUID().replaceAll("-", "").slice(0, 6).toUpperCase()}`

export function CheckoutContent() {
  const estate = getEstate(useSearchParams().get("estate"))
  const today = useToday()

  if (!estate) return <NoEstate />
  // Prices depend on the dates, which depend on today: wait for the browser's date.
  if (!today) return <div className="dark min-h-screen bg-background" />
  return <CheckoutForm estate={estate} today={today} />
}

function NoEstate() {
  return (
    <main className="dark flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <h1 className="font-serif text-3xl">Choose an estate first</h1>
      <p className="mt-3 text-sm text-muted-foreground">Pick a villa and your dates, then return here to reserve.</p>
      <Link
        href="/discover"
        className="mt-8 rounded-sm bg-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-gold hover:text-gold-foreground"
      >
        View estates
      </Link>
    </main>
  )
}

function CheckoutForm({ estate, today }: { estate: Estate; today: string }) {
  const params = useSearchParams()
  const form = useRef<HTMLFormElement>(null)

  const stay = resolveStay(params.get("arrival"), params.get("departure"), today)
  const nights = nightsBetween(stay)
  const guests = clampGuests(params.get("guests"), maxGuests(estate))

  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<string[]>([])
  const [guest, setGuest] = useState(emptyGuest)
  const [payment, setPayment] = useState(emptyPayment)
  const [guestErrors, setGuestErrors] = useState<Errors<GuestDetails>>({})
  const [paymentErrors, setPaymentErrors] = useState<Errors<PaymentDetails>>({})
  const [code, setCode] = useState<string | null>(null)

  const extras = addons.filter((a) => selected.includes(a.id))
  const totals = quote(
    estate.price,
    nights,
    extras.reduce((sum, a) => sum + a.price, 0),
  )

  if (code) {
    return <Confirmation {...{ code, estate, stay, nights, guests, extras }} deposit={totals.deposit} />
  }

  const goTo = (next: number) => {
    setStep(next)
    form.current?.scrollIntoView({ block: "start" })
  }

  const focusFirstError = () =>
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus())

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 0) {
      const errors = validateGuest(guest)
      setGuestErrors(errors)
      if (Object.keys(errors).length > 0) return focusFirstError()
    }
    if (step === 2) {
      const errors = validatePayment(payment, today)
      setPaymentErrors(errors)
      if (Object.keys(errors).length > 0) return focusFirstError()
      setCode(createCode(today))
      window.scrollTo(0, 0)
      return
    }
    goTo(step + 1)
  }

  const backParams = new URLSearchParams({ ...stay, guests: String(guests) })

  return (
    <main className="dark min-h-screen bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-10 lg:grid-cols-12 lg:px-10 lg:py-16">
        <aside className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-10">
            <Link
              href={`/estate/${estate.id}?${backParams}`}
              className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <ChevronLeft className="size-4" /> Back to estate
            </Link>
            <OrderSummary {...{ estate, stay, nights, guests, extras, totals }} />
          </div>
        </aside>

        <form ref={form} noValidate onSubmit={handleSubmit} className="min-w-0 scroll-mt-6 lg:col-span-7">
          <ol className="flex items-center gap-3 sm:gap-4">
            {steps.map((label, i) => (
              <li key={label} className={`flex items-center gap-3 ${i < steps.length - 1 ? "flex-1" : ""}`}>
                {/* Only finished steps can be reopened, so required details cannot be skipped. */}
                <button
                  type="button"
                  disabled={i >= step}
                  aria-current={i === step ? "step" : undefined}
                  aria-label={`Step ${i + 1}: ${label}`}
                  onClick={() => goTo(i)}
                  className="flex cursor-pointer items-center gap-3 disabled:cursor-default"
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full border text-xs transition-colors ${
                      i <= step ? "border-gold bg-gold text-gold-foreground" : "border-border text-muted-foreground"
                    }`}
                  >
                    {i < step ? <Check className="size-4" /> : `0${i + 1}`}
                  </span>
                  <span
                    className={`text-xs uppercase tracking-[0.18em] ${
                      i === step ? "text-foreground" : "hidden text-muted-foreground sm:inline"
                    }`}
                  >
                    {label}
                  </span>
                </button>
                {i < steps.length - 1 && <span className={`h-px flex-1 ${i < step ? "bg-gold" : "bg-border"}`} />}
              </li>
            ))}
          </ol>

          <div className="mt-10">
            {step === 0 && (
              <DetailsStep
                values={guest}
                errors={guestErrors}
                onChange={(field, value) => {
                  setGuest((g) => ({ ...g, [field]: value }))
                  setGuestErrors((errors) => ({ ...errors, [field]: undefined }))
                }}
              />
            )}
            {step === 1 && (
              <CurationsStep
                selected={selected}
                onToggle={(id) =>
                  setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
                }
              />
            )}
            {step === 2 && (
              <ReserveStep
                values={payment}
                errors={paymentErrors}
                deposit={totals.deposit}
                onChange={(field, value) => {
                  setPayment((p) => ({ ...p, [field]: value }))
                  setPaymentErrors((errors) => ({ ...errors, [field]: undefined }))
                }}
              />
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                className="cursor-pointer py-4 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
              >
                Previous
              </button>
            ) : (
              <span />
            )}
            {step < 2 ? (
              <button
                type="submit"
                className="cursor-pointer rounded-sm bg-foreground px-8 py-4 text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-gold hover:text-gold-foreground"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                className="flex cursor-pointer items-center gap-2 rounded-sm bg-gold px-6 py-4 text-xs uppercase tracking-[0.15em] text-gold-foreground shadow-[0_0_30px_-5px] shadow-gold/60 transition-all hover:shadow-[0_0_45px_0px] hover:shadow-gold/70 sm:px-10"
              >
                <Sparkle className="size-4" /> Confirm Request
              </button>
            )}
          </div>
        </form>
      </div>
    </main>
  )
}
