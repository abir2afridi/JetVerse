import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, ImageIcon, Clock, BookOpen, ArrowRight } from "lucide-react"
import Link from "next/link"

export function QuickLinks() {
  const quickLinks = [
    {
      title: "Compare Jets",
      description: "Side-by-side comparison with detailed specifications and performance charts",
      icon: BarChart3,
      href: "/compare",
      color: "text-blue-400",
      bgColor: "group-hover:bg-blue-400/10",
    },
    {
      title: "Gallery",
      description: "High-resolution images and wallpapers of fighter jets in action",
      icon: ImageIcon,
      href: "/gallery",
      color: "text-green-400",
      bgColor: "group-hover:bg-green-400/10",
    },
    {
      title: "Timeline",
      description: "Interactive timeline showing the evolution of fighter jet technology",
      icon: Clock,
      href: "/timeline",
      color: "text-yellow-400",
      bgColor: "group-hover:bg-yellow-400/10",
    },
    {
      title: "Blog & Articles",
      description: "In-depth articles about aviation history, technology, and analysis",
      icon: BookOpen,
      href: "/blog",
      color: "text-purple-400",
      bgColor: "group-hover:bg-purple-400/10",
    },
  ]

  return (
    <section className="py-16 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12 animate-fade-in-up">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">Explore More</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Dive deeper into the world of military aviation with our comprehensive tools and resources
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map((link, index) => {
            const Icon = link.icon
            return (
              <Card
                key={link.href}
                className={`group hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 border-border bg-card hover:bg-card/80 hover:scale-[1.02] transform animate-fade-in-up ${link.bgColor}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-lg bg-muted flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className={`h-6 w-6 ${link.color}`} />
                  </div>
                  <CardTitle className="font-heading text-lg text-balance">{link.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-sm text-muted-foreground text-pretty leading-relaxed">{link.description}</p>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent font-heading hover:scale-105 transform duration-200"
                  >
                    <Link href={link.href}>
                      Explore
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
