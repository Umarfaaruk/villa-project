import { Flame, Leaf, Plane, Snowflake, Sparkles, Star, Trees, Umbrella, Waves, Wine, type LucideIcon } from "lucide-react"
import type { Estate, FeatureIcon } from "@/lib/data"

const icons: Record<FeatureIcon, LucideIcon> = {
  wine: Wine,
  helipad: Plane,
  pool: Waves,
  garden: Trees,
  spa: Sparkles,
  fire: Flame,
  beach: Umbrella,
  tea: Leaf,
  ski: Snowflake,
  stars: Star,
}

export function EstateFeatures({ features }: { features: Estate["features"] }) {
  return (
    <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
      {features.map(({ icon, label }) => {
        const Icon = icons[icon]
        return (
          <li key={label} className="flex items-center gap-4">
            <span className="flex size-11 items-center justify-center rounded-full border border-gold/40 text-gold">
              <Icon className="size-5" strokeWidth={1.5} />
            </span>
            <span className="text-sm text-foreground">{label}</span>
          </li>
        )
      })}
    </ul>
  )
}
