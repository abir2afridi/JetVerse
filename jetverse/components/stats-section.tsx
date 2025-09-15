"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Plane, Globe, Calendar, Zap } from "lucide-react"

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const stats = [
    {
      icon: Plane,
      value: "500+",
      label: "Fighter Jets",
      description: "Comprehensive database",
      color: "text-primary",
    },
    {
      icon: Globe,
      value: "50+",
      label: "Countries",
      description: "Global coverage",
      color: "text-accent",
    },
    {
      icon: Calendar,
      value: "80+",
      label: "Years",
      description: "Aviation history",
      color: "text-olive-green",
    },
    {
      icon: Zap,
      value: "Mach 3+",
      label: "Top Speed",
      description: "Fastest recorded",
      color: "text-destructive",
    },
  ]

  return (
    <section className="py-16 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card
                key={index}
                className="text-center border-border bg-card/80 backdrop-blur hover:shadow-lg hover:shadow-primary/10 transition-all duration-500 hover:scale-105 transform animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <Icon
                      className={`h-8 w-8 ${stat.color} mx-auto hover:scale-110 transition-transform duration-300`}
                    />
                    <div className="space-y-1">
                      <div className="font-heading text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
                      <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                      <div className="text-xs text-muted-foreground leading-relaxed">{stat.description}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
