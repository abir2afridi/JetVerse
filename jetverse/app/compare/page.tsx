import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JetComparison } from "@/components/jet-comparison"

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <JetComparison />
      </main>
      <Footer />
    </div>
  )
}
