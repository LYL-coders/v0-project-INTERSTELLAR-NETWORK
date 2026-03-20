"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { locale, setLocale, t } = useI18n()

  const navItems = [
    { name: t("nav.home"), href: "#" },
    { name: t("nav.games"), href: "#games" },
    { name: t("nav.about"), href: "#about" },
    { name: t("nav.careers"), href: "#careers" },
    { name: t("nav.contact"), href: "#contact" },
  ]

  const toggleLocale = () => {
    setLocale(locale === "en" ? "zh" : "en")
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-8 w-8">
              <div className="absolute inset-0 rounded-full bg-primary/20" />
              <div className="absolute inset-1 rounded-full bg-primary/40" />
              <div className="absolute inset-2 rounded-full bg-primary" />
            </div>
            <span className="text-lg font-bold tracking-tight text-foreground">
              INTERSTELLAR
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLocale}
              className="gap-2"
            >
              <Globe className="h-4 w-4" />
              {locale === "en" ? "中文" : "EN"}
            </Button>
            <Button size="sm">
              {t("header.contact")}
            </Button>
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLocale}
                className="gap-2 justify-center"
              >
                <Globe className="h-4 w-4" />
                {locale === "en" ? "切换到中文" : "Switch to English"}
              </Button>
              <Button size="sm">
                {t("header.contact")}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
