import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JetsCatalog } from "@/components/jets-catalog"

export default function JetsPage() {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main className="pt-16 md:pt-20">
        <JetsCatalog />
      </main>
      <Footer />
    </div>
  )
}
