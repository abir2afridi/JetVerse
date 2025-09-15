import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JetsCatalog } from "@/components/jets-catalog"

export default function JetsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <JetsCatalog />
      </main>
      <Footer />
    </div>
  )
}
