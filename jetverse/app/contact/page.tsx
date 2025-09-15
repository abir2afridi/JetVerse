import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactPage } from "@/components/contact-page"

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ContactPage />
      </main>
      <Footer />
    </div>
  )
}
