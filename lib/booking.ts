/** Dates travel through the app as `YYYY-MM-DD` strings and are always handled in UTC,
 *  so a stay never shifts by a day in the visitor's time zone. */

const DAY = 24 * 60 * 60 * 1000
const SERVICE_RATE = 0.12
const DEPOSIT_RATE = 0.2
const DEFAULT_LEAD_DAYS = 14
const DEFAULT_NIGHTS = 5

export type Stay = { arrival: string; departure: string }

function toTime(date: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN
  const time = Date.parse(`${date}T00:00:00Z`)
  // Rejects dates that roll over, such as 2027-02-31.
  return !Number.isNaN(time) && new Date(time).toISOString().startsWith(date) ? time : NaN
}

export function addDays(date: string, days: number): string {
  const time = toTime(date)
  return Number.isNaN(time) ? "" : new Date(time + days * DAY).toISOString().slice(0, 10)
}

/** Today's date on the visitor's own calendar. */
export function localToday(now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/** Whole nights between two dates, or 0 when the range is invalid. */
export function nightsBetween({ arrival, departure }: Stay): number {
  const nights = (toTime(departure) - toTime(arrival)) / DAY
  return nights > 0 ? nights : 0
}

export function isBookable(stay: Stay, today: string): boolean {
  return nightsBetween(stay) > 0 && stay.arrival >= today
}

export function defaultStay(today: string): Stay {
  const arrival = addDays(today, DEFAULT_LEAD_DAYS)
  return { arrival, departure: addDays(arrival, DEFAULT_NIGHTS) }
}

/** The requested stay when it can be booked, otherwise the default one. */
export function resolveStay(arrival: string | null, departure: string | null, today: string): Stay {
  const requested = { arrival: arrival ?? "", departure: departure ?? "" }
  return isBookable(requested, today) ? requested : defaultStay(today)
}

export function formatStay({ arrival, departure }: Stay): string {
  const format = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
  return `${format.format(toTime(arrival))} — ${format.format(toTime(departure))}`
}

export function clampGuests(value: string | number | null, max: number, fallback = 2): number {
  const guests = Math.floor(Number(value ?? NaN))
  return Math.min(max, guests >= 1 ? guests : fallback)
}

export function quote(pricePerNight: number, nights: number, addonTotal = 0) {
  const subtotal = pricePerNight * nights
  const service = Math.round(subtotal * SERVICE_RATE)
  const total = subtotal + service + addonTotal
  return { subtotal, service, total, deposit: Math.round(total * DEPOSIT_RATE) }
}

export const formatPrice = (amount: number) => `$${amount.toLocaleString("en-US")}`

export const pluralize = (count: number, noun: string) => `${count} ${noun}${count === 1 ? "" : "s"}`
