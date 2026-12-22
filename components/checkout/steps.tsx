import { Check, Info } from "lucide-react"
import { Field, TextArea } from "@/components/checkout/field"
import { formatPrice } from "@/lib/booking"
import {
  formatCardNumber,
  formatExpiry,
  type Errors,
  type GuestDetails,
  type PaymentDetails,
} from "@/lib/checkout"
import { addons } from "@/lib/data"

type StepProps<T> = {
  values: T
  errors: Errors<T>
  onChange: (field: keyof T, value: string) => void
}

function StepHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <h1 className="font-serif text-3xl text-foreground">{title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{children}</p>
    </>
  )
}

export function DetailsStep({ values, errors, onChange }: StepProps<GuestDetails>) {
  const bind = (field: keyof GuestDetails) => ({
    value: values[field],
    error: errors[field],
    onChange: (value: string) => onChange(field, value),
  })
  return (
    <div>
      <StepHeading title="Guest Details">For your arrival arrangements and dedicated concierge.</StepHeading>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="First Name" required autoComplete="given-name" placeholder="Eleanor" {...bind("firstName")} />
        <Field label="Last Name" required autoComplete="family-name" placeholder="Whitmore" {...bind("lastName")} />
        <Field
          label="Email"
          required
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          {...bind("email")}
        />
        <Field label="Phone" type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" {...bind("phone")} />
        <Field
          label="Passport Number"
          autoComplete="off"
          placeholder="For international arrival verification"
          className="sm:col-span-2"
          {...bind("passport")}
        />
        <TextArea
          label="Special Requests"
          placeholder="Dietary preferences, celebrations, accessibility needs…"
          className="sm:col-span-2"
          value={values.requests}
          onChange={(value) => onChange("requests", value)}
        />
      </div>
    </div>
  )
}

export function CurationsStep({ selected, onToggle }: { selected: string[]; onToggle: (id: string) => void }) {
  return (
    <div>
      <StepHeading title="Curate Your Stay">Optional experiences arranged exclusively for your reservation.</StepHeading>
      <div className="mt-8 space-y-4">
        {addons.map((addon) => {
          const active = selected.includes(addon.id)
          return (
            <button
              key={addon.id}
              type="button"
              role="checkbox"
              aria-checked={active}
              onClick={() => onToggle(addon.id)}
              className={`flex w-full cursor-pointer items-start gap-4 rounded-sm border p-5 text-left transition-all duration-300 ${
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
                <span className="flex items-start justify-between gap-3">
                  <span className="font-serif text-lg leading-snug text-foreground">{addon.title}</span>
                  <span className="mt-1 shrink-0 text-sm font-medium text-gold">+{formatPrice(addon.price)}</span>
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{addon.description}</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function ReserveStep({ values, errors, onChange, deposit }: StepProps<PaymentDetails> & { deposit: number }) {
  const bind = (field: keyof PaymentDetails) => ({
    value: values[field],
    error: errors[field],
    onChange: (value: string) => onChange(field, value),
  })
  return (
    <div>
      <StepHeading title="Payment & Reservation">
        A 20% deposit secures your dates. The balance is settled with your concierge.
      </StepHeading>
      <p className="mt-6 flex gap-3 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm text-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-gold" />
        This is a demo checkout. Nothing is charged, sent or saved. Please use the test card 4242 4242 4242 4242,
        not a real one.
      </p>
      <div className="mt-6 grid gap-5">
        <Field label="Cardholder Name" required autoComplete="off" placeholder="Eleanor Whitmore" {...bind("cardName")} />
        <Field
          label="Card Number"
          required
          inputMode="numeric"
          autoComplete="off"
          placeholder="4242 4242 4242 4242"
          {...bind("cardNumber")}
          onChange={(value) => onChange("cardNumber", formatCardNumber(value))}
        />
        <div className="grid grid-cols-2 gap-5">
          <Field
            label="Expiry"
            required
            inputMode="numeric"
            autoComplete="off"
            placeholder="MM / YY"
            {...bind("cardExpiry")}
            onChange={(value) => onChange("cardExpiry", formatExpiry(value))}
          />
          <Field
            label="CVC"
            required
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            placeholder="123"
            {...bind("cardCVC")}
          />
        </div>
        <Field
          label="Billing Address"
          autoComplete="off"
          placeholder="Street, City, Country"
          {...bind("billingAddress")}
        />
      </div>
      <div className="mt-6 flex items-baseline justify-between rounded-sm border border-border bg-card px-5 py-4">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Deposit</span>
        <span className="font-serif text-2xl font-medium text-gold">{formatPrice(deposit)}</span>
      </div>
    </div>
  )
}
