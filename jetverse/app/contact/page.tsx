import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactPage } from "@/components/contact-page"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function Contact() {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main className="pt-16 md:pt-20">
        <ScrollReveal once={false}>
          <ContactPage />
        </ScrollReveal>
      </main>
      <ScrollReveal delay={0.1} once={false}>
        <Footer />
      </ScrollReveal>
    </div>
  )
}
