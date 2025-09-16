import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { TimelinePage } from "@/components/timeline-page"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function Timeline() {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main>
        <ScrollReveal once={false}>
          <TimelinePage />
        </ScrollReveal>
      </main>
      <ScrollReveal delay={0.1} once={false}>
        <Footer />
      </ScrollReveal>
    </div>
  )
}
