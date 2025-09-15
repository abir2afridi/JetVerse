import { Preloader } from "@/components/preloader"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { PerformanceStats } from "@/components/performance-stats"
import { FeaturedJets } from "@/components/featured-jets"
import { InteractiveTimeline } from "@/components/interactive-timeline"
import { QuickLinks } from "@/components/quick-links"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Preloader />
      <Navbar />
      <main>
        <HeroSection />
        <PerformanceStats />
        <FeaturedJets />
        <InteractiveTimeline />
        <QuickLinks />
      </main>
      <Footer />
    </div>
  )
}
