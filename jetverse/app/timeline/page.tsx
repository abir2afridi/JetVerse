import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { TimelinePage } from "@/components/timeline-page"

export default function Timeline() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <TimelinePage />
      </main>
      <Footer />
    </div>
  )
}
