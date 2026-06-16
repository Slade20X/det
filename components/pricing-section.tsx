import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Start",
    price: "299",
    desc: "Odświeżenie auta na co dzień.",
    features: [
      "Mycie wieloetapowe",
      "Czyszczenie felg i opon",
      "Odkurzanie wnętrza",
      "Czyszczenie szyb",
    ],
    featured: false,
  },
  {
    name: "Premium",
    price: "1290",
    desc: "Najczęściej wybierany pakiet.",
    features: [
      "Wszystko z pakietu Start",
      "Dekontaminacja lakieru",
      "Korekta jednoetapowa",
      "Powłoka ceramiczna (12 mies.)",
      "Pielęgnacja wnętrza",
    ],
    featured: true,
  },
  {
    name: "Showroom",
    price: "2990",
    desc: "Pełen detailing salonowy.",
    features: [
      "Wszystko z pakietu Premium",
      "Wieloetapowa korekta lakieru",
      "Powłoka ceramiczna (5 lat)",
      "Detailing wnętrza premium",
      "Zabezpieczenie szyb i felg",
    ],
    featured: false,
  },
]

export function PricingSection() {
  return (
    <section id="cennik" className="border-y border-border bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" />
            Cennik
          </div>
          <h2 className="font-heading text-4xl font-bold uppercase tracking-tight text-balance sm:text-5xl">
            Pakiety dopasowane do potrzeb
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border p-8 ${
                plan.featured
                  ? "border-primary bg-secondary"
                  : "border-border bg-background"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                  Polecany
                </span>
              )}
              <h3 className="font-heading text-2xl font-semibold uppercase tracking-tight">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-sm text-muted-foreground">od</span>
                <span className="font-heading text-5xl font-bold">
                  {plan.price}
                </span>
                <span className="text-muted-foreground">zł</span>
              </div>

              <ul className="mt-8 flex flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={plan.featured ? "default" : "outline"}
                className={`mt-8 h-11 ${plan.featured ? "" : "border-border bg-transparent"}`}
              >
                <a href="#kontakt">Wybierz pakiet</a>
              </Button>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Ceny orientacyjne — ostateczna wycena zależy od stanu i rozmiaru auta.
        </p>
      </div>
    </section>
  )
}
