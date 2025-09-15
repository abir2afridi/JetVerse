import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { GalleryPage } from "@/components/gallery-page"

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <GalleryPage />
      </main>
      <Footer />
    </div>
  )
}
