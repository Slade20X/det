import { Globe, MessageCircle, Send } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-sm bg-primary font-heading text-lg font-bold text-primary-foreground">
                A
              </span>
              <span className="font-heading text-xl font-bold uppercase tracking-wider">
                Apex<span className="text-primary">.</span>
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Studio detailingu premium. Precyzja, pasja i najwyższa jakość
              pielęgnacji Twojego auta.
            </p>
            <div className="mt-6 flex gap-3">
              {[Globe, MessageCircle, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  aria-label="Profil w mediach społecznościowych"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterCol
              title="Usługi"
              links={["Powłoki ceramiczne", "Korekta lakieru", "Detailing wnętrza", "Folie PPF"]}
            />
            <FooterCol
              title="Studio"
              links={["O nas", "Realizacje", "Cennik", "Kontakt"]}
            />
            <FooterCol
              title="Kontakt"
              links={["+48 600 100 200", "kontakt@apexdetailing.pl", "Warszawa"]}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} APEX Detailing Studio. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-foreground">
              Polityka prywatności
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Regulamin
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="font-heading text-sm font-semibold uppercase tracking-wider">
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-3">
        {links.map((l) => (
          <li key={l}>
            <a
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
