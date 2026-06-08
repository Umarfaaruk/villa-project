import { Suspense } from "react"
import { CheckoutContent } from "@/components/checkout-content"

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutContent />
    </Suspense>
  )
}
