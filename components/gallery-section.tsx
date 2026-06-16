import Image from "next/image"

const items = [
  { src: "/hero-car.png", alt: "Realizacja — auto sportowe", span: "lg:col-span-2 lg:row-span-2" },
  { src: "/service-ceramic.png", alt: "Realizacja — powłoka ceramiczna", span: "" },
  { src: "/service-interior.png", alt: "Realizacja — detailing wnętrza", span: "" },
  { src: "/service-polish.png", alt: "Realizacja — korekta lakieru", span: "lg:col-span-2" },
]

export function GallerySection() {
  return (
    <section id="realizacje" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
              <span className="h-px w-8 bg-primary" />
              Nasze realizacje
            </div>
            <h2 className="font-heading text-4xl font-bold uppercase tracking-tight text-balance sm:text-5xl">
              Efekty, które mówią same za siebie
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Każde auto traktujemy indywidualnie. Zobacz wybrane realizacje z
            naszego studia.
          </p>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.alt}
              className={`group relative overflow-hidden rounded-xl border border-border ${item.span}`}
            >
              <Image
                src={item.src || "/placeholder.svg"}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
