"use client"

import { Rocket, Sword, Crosshair, Castle, Car, Smartphone } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"

const gameIcons = [Rocket, Sword, Crosshair, Castle, Car, Smartphone]

export function Services() {
  const { t } = useI18n()

  const games = [
    {
      icon: gameIcons[0],
      title: t("games.1.title"),
      description: t("games.1.desc"),
    },
    {
      icon: gameIcons[1],
      title: t("games.2.title"),
      description: t("games.2.desc"),
    },
    {
      icon: gameIcons[2],
      title: t("games.3.title"),
      description: t("games.3.desc"),
    },
    {
      icon: gameIcons[3],
      title: t("games.4.title"),
      description: t("games.4.desc"),
    },
    {
      icon: gameIcons[4],
      title: t("games.5.title"),
      description: t("games.5.desc"),
    },
    {
      icon: gameIcons[5],
      title: t("games.6.title"),
      description: t("games.6.desc"),
    },
  ]

  return (
    <section id="games" className="py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            {t("games.label")}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 text-balance">
            {t("games.title")}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed text-pretty">
            {t("games.description")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <Card 
              key={game.title}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group cursor-pointer"
            >
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <game.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-foreground">{game.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {game.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
