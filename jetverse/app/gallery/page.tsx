import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { GalleryPage } from "@/components/gallery-page"

export default function Gallery() {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main className="pt-16 md:pt-20">
        <GalleryPage />
      </main>
      <Footer />
    </div>
  )
}
