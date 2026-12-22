"use client"

import { useSyncExternalStore } from "react"
import { localToday } from "@/lib/booking"

const subscribe = () => () => {}

/** Today's date, or "" while prerendering: pages are built once and served for months. */
export function useToday(): string {
  return useSyncExternalStore(subscribe, () => localToday(), () => "")
}
