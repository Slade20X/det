import Image from "next/image"
import { Shield, Sparkles, Sofa, Layers } from "lucide-react"

const services = [
  {
    icon: Shield,
    title: "Powłoki ceramiczne",
    desc: "Wieloletnia ochrona lakieru, efekt hydrofobowy i głęboki połysk. Pełna ochrona przed warunkami atmosferycznymi.",
    image: "/service-ceramic.png",
    tag: "Najpopularniejsze",
  },
  {
    icon: Sparkles,
    title: "Korekta lakieru",
    desc: "Usuwamy rysy, hologramy i zmatowienia. Wielostopniowa polerka przywracająca lakierowi idealny stan.",
    image: "/service-polish.png",
  },
  {
    icon: Sofa,
    title: "Detailing wnętrza",
    desc: "Głębokie czyszczenie, pielęgnacja skóry i tapicerki oraz dekontaminacja. Wnętrze jak nowe.",
    image: "/service-interior.png",
  },
  {
    icon: Layers,
    title: "Folie ochronne PPF",
    desc: "Niewidzialna warstwa chroniąca lakier przed odpryskami i uszkodzeniami mechanicznymi.",
    image: "/hero-car.png",
  },
]

export function ServicesSection() {
  return (
    <section id="uslugi" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" />
            Nasze usługi
          </div>
          <h2 className="font-heading text-4xl font-bold uppercase tracking-tight text-balance sm:text-5xl">
            Kompleksowa pielęgnacja Twojego auta
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={s.image || "/placeholder.svg"}
                  alt={s.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                {s.tag && (
                  <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                    {s.tag}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                  <s.icon className="size-5" />
                </div>
                <h3 className="font-heading text-2xl font-semibold uppercase tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
