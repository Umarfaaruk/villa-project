export type GuestDetails = {
  firstName: string
  lastName: string
  email: string
  phone: string
  passport: string
  requests: string
}

export type PaymentDetails = {
  cardName: string
  cardNumber: string
  cardExpiry: string
  cardCVC: string
  billingAddress: string
}

export type Errors<T> = Partial<Record<keyof T, string>>

const digits = (value: string) => value.replace(/\D/g, "")

export const formatCardNumber = (value: string) =>
  digits(value)
    .slice(0, 19)
    .replace(/(\d{4})(?=\d)/g, "$1 ")

export function formatExpiry(value: string): string {
  const d = digits(value).slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d
}

export function validateGuest(guest: GuestDetails): Errors<GuestDetails> {
  const errors: Errors<GuestDetails> = {}
  if (!guest.firstName.trim()) errors.firstName = "Enter your first name."
  if (!guest.lastName.trim()) errors.lastName = "Enter your last name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.email.trim())) errors.email = "Enter a valid email address."
  return errors
}

/** `today` is a `YYYY-MM-DD` string. */
export function validatePayment(payment: PaymentDetails, today: string): Errors<PaymentDetails> {
  const errors: Errors<PaymentDetails> = {}
  if (!payment.cardName.trim()) errors.cardName = "Enter the name on the card."
  if (digits(payment.cardNumber).length < 13) errors.cardNumber = "Enter a full card number."
  if (!/^\d{3,4}$/.test(payment.cardCVC.trim())) errors.cardCVC = "Enter the 3 or 4 digit code."

  const expiry = digits(payment.cardExpiry)
  const month = Number(expiry.slice(0, 2))
  if (expiry.length !== 4 || month < 1 || month > 12) {
    errors.cardExpiry = "Enter the expiry as MM / YY."
  } else if (`20${expiry.slice(2)}-${expiry.slice(0, 2)}` < today.slice(0, 7)) {
    errors.cardExpiry = "This card has expired."
  }
  return errors
}
