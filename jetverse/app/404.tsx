"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plane, Home, Search } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function NotFound() {
  const [crashed, setCrashed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setCrashed(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center p-4">
      <ScrollReveal once={false}>
        <div className="text-center max-w-md mx-auto">
        <div className="relative mb-8">
          <Plane
            className={`w-24 h-24 mx-auto text-primary transition-all duration-1000 ${
              crashed ? "rotate-45 translate-y-4 text-destructive" : ""
            }`}
          />
          {crashed && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 bg-accent rounded-full animate-ping opacity-75" />
            </div>
          )}
        </div>

        <h1 className="font-heading text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="font-heading text-2xl font-semibold mb-4 text-balance">Mission Failed</h2>
        <p className="text-muted-foreground mb-8 text-pretty">
          The target page has gone off radar. Our navigation systems couldn't locate the requested coordinates.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="font-heading">
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Return to Base
            </Link>
          </Button>
          <Button variant="outline" asChild className="font-heading bg-transparent">
            <Link href="/jets">
              <Search className="w-4 h-4 mr-2" />
              Search Jets
            </Link>
          </Button>
        </div>
        </div>
      </ScrollReveal>
    </div>
  )
}
