import { Navbar } from "@/components/navbar"
import { AboutPage } from "@/components/about-page"
import MinimalFooter from "@/components/minimal-footer"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function About() {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main className="pt-16 md:pt-20">
        <ScrollReveal once={false}>
          <AboutPage />
        </ScrollReveal>
      </main>
      <ScrollReveal delay={0.1} once={false}>
        <MinimalFooter />
      </ScrollReveal>
    </div>
  )
}
