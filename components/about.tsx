"use client"

import { CheckCircle } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export function About() {
  const { t } = useI18n()

  const features = [
    t("about.feature.1"),
    t("about.feature.2"),
    t("about.feature.3"),
    t("about.feature.4"),
  ]

  const timeline = [
    { year: "2016", event: t("about.timeline.1") },
    { year: "2018", event: t("about.timeline.2") },
    { year: "2021", event: t("about.timeline.3") },
    { year: "2024", event: t("about.timeline.4") },
  ]

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              {t("about.label")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 text-balance">
              {t("about.title")}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 text-pretty">
              {t("about.description")}
            </p>

            <ul className="space-y-4">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-primary/5 rounded-2xl blur-2xl" />
            <div className="relative bg-card border border-border rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-foreground mb-8">
                {t("about.timeline.title")}
              </h3>
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={item.year} className="relative pl-8">
                    <div className="absolute left-0 top-0 h-full w-px bg-border">
                      {index === timeline.length - 1 && (
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary" />
                      )}
                    </div>
                    <div className="absolute left-0 top-1 -translate-x-1/2 w-2 h-2 rounded-full bg-primary/50" />
                    <span className="text-primary font-bold text-sm">
                      {item.year}
                    </span>
                    <p className="text-muted-foreground mt-1">
                      {item.event}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
