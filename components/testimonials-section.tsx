import { Star } from "lucide-react"

const reviews = [
  {
    name: "Marek W.",
    car: "BMW M4",
    text: "Auto wygląda lepiej niż w salonie. Powłoka ceramiczna robi ogromną różnicę, a obsługa na najwyższym poziomie.",
  },
  {
    name: "Karolina S.",
    car: "Audi Q5",
    text: "Wnętrze odzyskało blask, skóra jak nowa. Profesjonalizm i dbałość o każdy detal. Polecam w 100%.",
  },
  {
    name: "Tomasz L.",
    car: "Porsche 911",
    text: "Korekta lakieru usunęła wszystkie rysy. Widać pasję i doświadczenie. Na pewno wrócę z kolejnym autem.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" />
            Opinie klientów
          </div>
          <h2 className="font-heading text-4xl font-bold uppercase tracking-tight text-balance sm:text-5xl">
            Zaufali nam właściciele aut premium
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col rounded-xl border border-border bg-card p-8"
            >
              <div className="mb-4 flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="flex-1 leading-relaxed text-foreground">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="font-semibold">{r.name}</p>
                <p className="text-sm text-muted-foreground">{r.car}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
