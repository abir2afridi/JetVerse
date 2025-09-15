import { Navbar } from "@/components/navbar"
import { AboutPage } from "@/components/about-page"
import MinimalFooter from "@/components/minimal-footer"

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <AboutPage />
      </main>
      <MinimalFooter />
    </div>
  )
}
