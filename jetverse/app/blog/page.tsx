import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogPage } from "@/components/blog-page"

export default function Blog() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <BlogPage />
      </main>
      <Footer />
    </div>
  )
}
