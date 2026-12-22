import { ChefHat, ConciergeBell, Anchor, Sparkles } from "lucide-react"

const services = [
  {
    icon: ChefHat,
    title: "Private Chef",
    description:
      "A personal culinary director composes daily menus sourced from the finest local markets and cellars.",
  },
  {
    icon: ConciergeBell,
    title: "24/7 Concierge",
    description:
      "A single dedicated point of contact orchestrates every detail of your stay, day or night.",
  },
  {
    icon: Anchor,
    title: "Yacht Charter",
    description:
      "Crewed vessels arranged on request, from intimate day sails to extended coastal voyages.",
  },
  {
    icon: Sparkles,
    title: "Wellness & Spa",
    description:
      "In-villa therapists, private trainers, and bespoke treatments curated to restore the senses.",
  },
]

export function Services() {
  return (
    <section id="experience" className="scroll-mt-20 border-y border-border bg-secondary py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">The Experience</p>
          <h2 className="mt-5 text-balance font-serif text-4xl leading-tight text-foreground lg:text-5xl">
            Service composed around a single guest — you.
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Beyond the walls of each estate lies an invisible team devoted to anticipating every
            need before it is spoken.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.title}
              className="group flex flex-col gap-5 bg-background p-8 transition-colors duration-500 hover:bg-card"
            >
              <span className="flex size-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-gold-foreground">
                <s.icon className="size-5" strokeWidth={1.5} />
              </span>
              <h3 className="font-serif text-xl text-foreground">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
