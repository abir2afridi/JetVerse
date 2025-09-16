import { Preloader } from "@/components/preloader"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { PerformanceStats } from "@/components/performance-stats"
import { FeaturedJets } from "@/components/featured-jets"
import { InteractiveTimeline } from "@/components/interactive-timeline"
import { QuickLinks } from "@/components/quick-links"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent">
      <Preloader />
      <Navbar />
      <main>
        <HeroSection />
        <ScrollReveal delay={0.1} once={false}>
          <PerformanceStats />
        </ScrollReveal>
        <ScrollReveal delay={0.15} once={false}>
          <FeaturedJets />
        </ScrollReveal>
        <ScrollReveal delay={0.2} once={false}>
          <InteractiveTimeline />
        </ScrollReveal>
        <ScrollReveal delay={0.25} once={false}>
          <QuickLinks />
        </ScrollReveal>
      </main>
      <ScrollReveal delay={0.15} once={false}>
        <Footer />
      </ScrollReveal>
    </div>
  )
}
