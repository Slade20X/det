"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const info = [
  { icon: MapPin, label: "Adres", value: "ul. Lakiernicza 12, 00-001 Warszawa" },
  { icon: Phone, label: "Telefon", value: "+48 600 100 200" },
  { icon: Mail, label: "E-mail", value: "kontakt@apexdetailing.pl" },
  { icon: Clock, label: "Godziny", value: "Pn–Pt 8:00–18:00, Sob 9:00–14:00" },
]

export function ContactSection() {
  const [sent, setSent] = useState(false)

  return (
    <section id="kontakt" className="border-t border-border bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
              <span className="h-px w-8 bg-primary" />
              Kontakt
            </div>
            <h2 className="font-heading text-4xl font-bold uppercase tracking-tight text-balance sm:text-5xl">
              Umów wizytę w studiu
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Skontaktuj się z nami, a przygotujemy indywidualną wycenę i
              zaproponujemy najlepszy termin dla Twojego auta.
            </p>

            <ul className="mt-10 flex flex-col gap-6">
              {info.map((i) => (
                <li key={i.label} className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <i.icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-wide text-muted-foreground">
                      {i.label}
                    </p>
                    <p className="font-medium">{i.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="size-12 text-primary" />
                <h3 className="mt-4 font-heading text-2xl font-semibold uppercase">
                  Dziękujemy!
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Odezwiemy się do Ciebie najszybciej jak to możliwe.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
                className="flex flex-col gap-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Imię i nazwisko" name="name" placeholder="Jan Kowalski" />
                  <Field label="Telefon" name="phone" type="tel" placeholder="+48 600 000 000" />
                </div>
                <Field label="Marka i model auta" name="car" placeholder="np. Audi A6" />
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Zakres usług
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Opisz czego potrzebujesz..."
                    className="rounded-md border border-input bg-secondary px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
                  />
                </div>
                <Button type="submit" size="lg" className="mt-2 h-12">
                  Wyślij zapytanie
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="rounded-md border border-input bg-secondary px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
      />
    </div>
  )
}
