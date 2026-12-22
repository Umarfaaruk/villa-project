import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { test } from "node:test"
import {
  addDays,
  clampGuests,
  formatStay,
  isBookable,
  localToday,
  nightsBetween,
  quote,
  resolveStay,
} from "./booking.ts"
import { formatCardNumber, formatExpiry, validateGuest, validatePayment } from "./checkout.ts"
import { collections, estates } from "./data.ts"
import { filterEstates } from "./search.ts"

const ids = (filters: Parameters<typeof filterEstates>[1]) => filterEstates(estates, filters).map((e) => e.id)

test("nights are counted across months and daylight-saving changes", () => {
  assert.equal(nightsBetween({ arrival: "2027-01-30", departure: "2027-02-02" }), 3)
  assert.equal(nightsBetween({ arrival: "2027-03-13", departure: "2027-03-15" }), 2)
})

test("invalid or reversed ranges have no nights", () => {
  assert.equal(nightsBetween({ arrival: "2027-01-05", departure: "2027-01-05" }), 0)
  assert.equal(nightsBetween({ arrival: "2027-01-05", departure: "2027-01-01" }), 0)
  assert.equal(nightsBetween({ arrival: "2027-02-31", departure: "2027-03-05" }), 0)
  assert.equal(nightsBetween({ arrival: "", departure: "junk" }), 0)
})

test("stays in the past cannot be booked and fall back to a future default", () => {
  assert.equal(isBookable({ arrival: "2026-07-12", departure: "2026-07-17" }, "2026-12-23"), false)
  assert.deepEqual(resolveStay("2026-07-12", "2026-07-17", "2026-12-23"), {
    arrival: "2027-01-06",
    departure: "2027-01-11",
  })
  assert.deepEqual(resolveStay("2027-05-01", "2027-05-03", "2026-12-23"), {
    arrival: "2027-05-01",
    departure: "2027-05-03",
  })
})

test("dates are formatted without shifting a day", () => {
  assert.equal(formatStay({ arrival: "2027-01-01", departure: "2027-01-04" }), "Jan 1, 2027 — Jan 4, 2027")
  assert.equal(addDays("2026-12-31", 1), "2027-01-01")
  assert.equal(localToday(new Date(2027, 0, 5, 23, 59)), "2027-01-05")
})

test("guests stay within what the estate sleeps", () => {
  assert.equal(clampGuests("40", 6), 6)
  assert.equal(clampGuests("4", 6), 4)
  for (const bad of ["0", "-3", "abc", null]) assert.equal(clampGuests(bad, 6), 2)
})

test("quote adds the service fee and add-ons, then a 20% deposit", () => {
  assert.deepEqual(quote(2000, 5, 480), { subtotal: 10000, service: 1200, total: 11680, deposit: 2336 })
})

test("search and filters", () => {
  assert.equal(ids({}).length, estates.length)
  assert.deepEqual(ids({ location: " amalfi " }), ["villa-serena"])
  assert.deepEqual(ids({ guests: 13 }), ["alpine-haus"])
  assert.deepEqual(ids({ bedrooms: "6" }), ["villa-serena", "alpine-haus"])
  assert.deepEqual(ids({ price: "over-2500" }), ["alpine-haus"])
  assert.deepEqual(ids({ amenity: "spa" }), ["the-dune-house", "alpine-haus"])
  assert.deepEqual(ids({ location: "Kyoto", vibe: "ski" }), [])
})

test("every collection leads to an estate and every image exists", () => {
  for (const c of collections) assert.ok(ids({ location: c.query }).length > 0, c.name)
  const images = [...collections.map((c) => c.image), ...estates.flatMap((e) => [e.image, ...e.gallery.map((g) => g.src)])]
  for (const src of images) assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), src)
})

test("checkout validation", () => {
  const guest = { firstName: "A", lastName: "B", email: "a@b.co", phone: "", passport: "", requests: "" }
  assert.deepEqual(validateGuest(guest), {})
  assert.ok(validateGuest({ ...guest, email: "a@b" }).email)

  const card = {
    cardName: "A B",
    cardNumber: "4242 4242 4242 4242",
    cardExpiry: "12 / 26",
    cardCVC: "123",
    billingAddress: "",
  }
  assert.deepEqual(validatePayment(card, "2026-12-23"), {})
  assert.ok(validatePayment(card, "2027-01-01").cardExpiry)
  assert.ok(validatePayment({ ...card, cardExpiry: "13 / 30" }, "2026-12-23").cardExpiry)
  assert.equal(formatCardNumber("4242424242424242"), "4242 4242 4242 4242")
  assert.equal(formatExpiry("1230"), "12 / 30")
})
