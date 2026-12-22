import Link from "next/link"
import { Calendar, Check, Compass, CreditCard, User, type LucideIcon } from "lucide-react"
import { formatPrice, formatStay, pluralize, type Stay } from "@/lib/booking"
import type { addons, Estate } from "@/lib/data"

export function Confirmation({
  code,
  estate,
  stay,
  nights,
  guests,
  extras,
  deposit,
}: {
  code: string
  estate: Estate
  stay: Stay
  nights: number
  guests: number
  extras: typeof addons
  deposit: number
}) {
  return (
    <main className="dark flex min-h-screen items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="w-full max-w-2xl rounded-sm border border-border bg-card p-8 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)] md:p-12">
        <div className="flex flex-col items-center text-center">
          <span className="mb-6 flex size-16 items-center justify-center rounded-full border border-gold bg-gold/10 text-gold">
            <Check className="size-8" strokeWidth={2} />
          </span>
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold">Stay requested</p>
          <h1 className="mt-3 font-serif text-3xl text-foreground md:text-4xl">Your request is composed</h1>
          <p className="mt-6 rounded-full border border-gold/30 bg-gold/5 px-6 py-2 text-xs uppercase tracking-[0.2em] text-gold">
            Code: {code}
          </p>
        </div>

        <div className="mt-10 border-t border-border pt-8">
          <h2 className="mb-4 font-serif text-xl text-foreground">Reservation Summary</h2>
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <Detail icon={Compass} label="Estate" value={estate.name} />
            <Detail icon={Calendar} label="Dates" value={`${formatStay(stay)} (${pluralize(nights, "night")})`} />
            <Detail icon={User} label="Guests" value={pluralize(guests, "guest")} />
            <Detail icon={CreditCard} label="Deposit (20%)" value={formatPrice(deposit)} />
          </dl>
          {extras.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-2 text-xs uppercase tracking-[0.2em] text-gold">Selected Curations</h3>
              <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                {extras.map((extra) => (
                  <li key={extra.id}>{extra.title}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-10 border-t border-border pt-8 text-center text-xs leading-relaxed text-muted-foreground">
          <p>This is a demo, so no booking was made, no email was sent and no card was charged.</p>
          <Link
            href="/"
            className="mt-8 inline-block rounded-sm bg-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-gold hover:text-gold-foreground"
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  )
}

function Detail({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-gold" />
      <div>
        <dt className="text-muted-foreground">{label}</dt>
        <dd className="text-foreground">{value}</dd>
      </div>
    </div>
  )
}
