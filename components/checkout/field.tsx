import { useId } from "react"

const inputClass =
  "w-full rounded-sm border border-border bg-card px-4 py-3 text-sm text-foreground transition-all placeholder:text-muted-foreground/70 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold aria-invalid:border-destructive"

type FieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  className?: string
}

export function Field({
  label,
  onChange,
  error,
  className,
  ...input
}: FieldProps & Omit<React.ComponentProps<"input">, keyof FieldProps>) {
  const id = useId()
  return (
    <div className={className}>
      <FieldLabel htmlFor={id} required={input.required}>
        {label}
      </FieldLabel>
      <input
        id={id}
        className={inputClass}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        {...input}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function TextArea({
  label,
  onChange,
  className,
  ...textarea
}: Omit<FieldProps, "error"> & Omit<React.ComponentProps<"textarea">, keyof FieldProps>) {
  const id = useId()
  return (
    <div className={className}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <textarea
        id={id}
        rows={3}
        className={`${inputClass} resize-none`}
        onChange={(e) => onChange(e.target.value)}
        {...textarea}
      />
    </div>
  )
}

function FieldLabel({ children, ...label }: React.ComponentProps<"label"> & { required?: boolean }) {
  const { required, ...rest } = label
  return (
    <label className="mb-2 block text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground" {...rest}>
      {children}
      {!required && <span className="normal-case tracking-normal"> (optional)</span>}
    </label>
  )
}
