import { Suspense } from "react"
import type { Metadata } from "next"
import { CheckoutContent } from "@/components/checkout/checkout-content"

export const metadata: Metadata = {
  title: "Reserve Your Stay",
  robots: { index: false },
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="dark min-h-screen bg-background" />}>
      <CheckoutContent />
    </Suspense>
  )
}
