import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JetProfile } from "@/components/jet-profile"
import { jetDatabase } from "@/lib/jet-database"

interface JetPageProps {
  params: {
    id: string
  }
}

export default function JetPage({ params }: JetPageProps) {
  const jet = jetDatabase.find((j) => j.id === params.id)

  if (!jet) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <JetProfile jet={jet} />
      </main>
      <Footer />
    </div>
  )
}

export function generateStaticParams() {
  return jetDatabase.map((jet) => ({
    id: jet.id,
  }))
}
