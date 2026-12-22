"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Check, ChevronDown } from "lucide-react"

export type FilterOption<T extends string> = { value: T; label: string }

export function FilterDropdown<T extends string>({
  label,
  allLabel,
  options,
  value,
  onChange,
}: {
  label: string
  allLabel: string
  options: FilterOption<T>[]
  value: T | null
  onChange: (value: T | null) => void
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const selected = options.find((o) => o.value === value)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  const select = (next: T | null) => {
    onChange(next)
    setOpen(false)
    trigger.current?.focus()
  }

  return (
    <div ref={root} className="sm:relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.15em] transition-all duration-300 ${
          selected
            ? "border-gold bg-gold/10 text-gold"
            : "border-border bg-card text-foreground hover:border-foreground/45"
        }`}
      >
        {selected?.label ?? label}
        <ChevronDown className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          id={panelId}
          role="group"
          aria-label={label}
          className="absolute inset-x-0 z-30 mt-2 sm:right-auto sm:min-w-[210px] rounded-sm border border-border bg-card p-2 shadow-xl"
        >
          {[{ value: null, label: allLabel }, ...options].map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={option.value === value}
              onClick={() => select(option.value)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 rounded px-4 py-2.5 text-left text-xs uppercase tracking-[0.1em] transition-colors hover:bg-gold/10 hover:text-gold"
            >
              {option.label}
              {option.value === value && <Check className="size-3.5 text-gold" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
