const steps = [
  {
    num: "01",
    title: "Diagnoza i konsultacja",
    desc: "Oceniamy stan lakieru i wnętrza, dobieramy zakres prac dopasowany do Twojego auta.",
  },
  {
    num: "02",
    title: "Mycie i dekontaminacja",
    desc: "Bezpieczne mycie wieloetapowe oraz usunięcie zanieczyszczeń wtopionych w lakier.",
  },
  {
    num: "03",
    title: "Korekta i zabezpieczenie",
    desc: "Polerowanie powierzchni i aplikacja powłoki ceramicznej lub folii ochronnej.",
  },
  {
    num: "04",
    title: "Kontrola jakości i odbiór",
    desc: "Finalna inspekcja w świetle kontrolnym i przekazanie auta w idealnym stanie.",
  },
]

export function ProcessSection() {
  return (
    <section id="proces" className="border-y border-border bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" />
            Jak pracujemy
          </div>
          <h2 className="font-heading text-4xl font-bold uppercase tracking-tight text-balance sm:text-5xl">
            Proces dopracowany w każdym detalu
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.num} className="bg-card p-8">
              <span className="font-heading text-5xl font-bold text-primary">
                {step.num}
              </span>
              <h3 className="mt-6 font-heading text-xl font-semibold uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
