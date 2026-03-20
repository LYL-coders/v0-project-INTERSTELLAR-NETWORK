"use client"

import { I18nProvider } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <I18nProvider>
      <main className="min-h-screen bg-background">
        <Header />
        <Hero />
        <Services />
        <About />
        <Contact />
        <Footer />
      </main>
    </I18nProvider>
  )
}
