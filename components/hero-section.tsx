import Image from "next/image"
import { ArrowRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden pt-16">
      <Image
        src="/hero-car.png"
        alt="Czarne luksusowe auto sportowe w studiu detailingowym"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" />
            Studio detailingu premium
          </div>
          <h1 className="font-heading text-5xl font-bold uppercase leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl">
            Twoje auto.
            <br />
            <span className="text-primary">Nasza pasja.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Powłoki ceramiczne, korekta lakieru i detailing wnętrza na
            najwyższym poziomie. Przywracamy autom blask salonowy — z dbałością
            o każdy detal.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="h-12 px-8 text-base">
              <a href="#kontakt">
                Umów wizytę
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-border bg-transparent px-8 text-base"
            >
              <a href="#uslugi">Zobacz usługi</a>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-primary text-primary"
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">5.0</span> /
                480+ opinii
              </span>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="font-heading text-2xl font-bold">10+ lat</p>
              <p className="text-sm text-muted-foreground">doświadczenia</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="font-heading text-2xl font-bold">3500+</p>
              <p className="text-sm text-muted-foreground">aut w studiu</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
