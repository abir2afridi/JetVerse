"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plane, Zap, Shield, Radar, Cpu, Rocket } from "lucide-react"

interface TimelineEvent {
  id: string
  year: number
  generation: string
  title: string
  description: string
  keyTechnologies: string[]
  exampleJets: {
    name: string
    country: string
    flag: string
    image?: string
  }[]
  icon: React.ComponentType<{ className?: string }>
  color: string
}

export function TimelinePage() {
  const [selectedGeneration, setSelectedGeneration] = useState<string | null>(null)

  const timelineEvents: TimelineEvent[] = [
    {
      id: "1st-gen",
      year: 1944,
      generation: "1st Generation",
      title: "The Jet Age Begins",
      description:
        "The first operational jet fighters marked the beginning of a new era in aviation. These aircraft featured basic jet engines and conventional designs adapted from propeller aircraft.",
      keyTechnologies: ["Turbojet engines", "Swept wings", "Basic radar", "Conventional armament"],
      exampleJets: [
        { name: "Me 262", country: "Germany", flag: "🇩🇪" },
        { name: "F-80 Shooting Star", country: "USA", flag: "🇺🇸" },
        { name: "MiG-15", country: "USSR", flag: "🇷🇺" },
      ],
      icon: Plane,
      color: "text-blue-500",
    },
    {
      id: "2nd-gen",
      year: 1950,
      generation: "2nd Generation",
      title: "Supersonic Breakthrough",
      description:
        "Second-generation fighters achieved supersonic flight and introduced more sophisticated radar systems. These aircraft featured improved aerodynamics and more powerful engines.",
      keyTechnologies: ["Supersonic flight", "Afterburners", "Improved radar", "Air-to-air missiles"],
      exampleJets: [
        { name: "F-100 Super Sabre", country: "USA", flag: "🇺🇸" },
        { name: "MiG-19", country: "USSR", flag: "🇷🇺" },
        { name: "F-104 Starfighter", country: "USA", flag: "🇺🇸" },
      ],
      icon: Zap,
      color: "text-yellow-500",
    },
    {
      id: "3rd-gen",
      year: 1960,
      generation: "3rd Generation",
      title: "Multi-Role Capability",
      description:
        "Third-generation fighters introduced multi-role capabilities, advanced avionics, and beyond-visual-range combat. These aircraft could perform both air-to-air and air-to-ground missions effectively.",
      keyTechnologies: ["Multi-role capability", "BVR missiles", "Advanced avionics", "Improved maneuverability"],
      exampleJets: [
        { name: "F-4 Phantom II", country: "USA", flag: "🇺🇸" },
        { name: "MiG-21", country: "USSR", flag: "🇷🇺" },
        { name: "Mirage III", country: "France", flag: "🇫🇷" },
      ],
      icon: Radar,
      color: "text-green-500",
    },
    {
      id: "4th-gen",
      year: 1970,
      generation: "4th Generation",
      title: "Fly-by-Wire and Agility",
      description:
        "Fourth-generation fighters featured fly-by-wire controls, improved agility, and sophisticated electronic systems. These aircraft emphasized maneuverability and pilot situational awareness.",
      keyTechnologies: ["Fly-by-wire controls", "Pulse-Doppler radar", "Electronic warfare", "High agility"],
      exampleJets: [
        { name: "F-16 Fighting Falcon", country: "USA", flag: "🇺🇸" },
        { name: "F/A-18 Hornet", country: "USA", flag: "🇺🇸" },
        { name: "MiG-29", country: "USSR", flag: "🇷🇺" },
      ],
      icon: Cpu,
      color: "text-purple-500",
    },
    {
      id: "4.5-gen",
      year: 1990,
      generation: "4.5 Generation",
      title: "Enhanced Capabilities",
      description:
        "Generation 4.5 fighters bridged the gap to 5th generation with enhanced avionics, improved sensors, and some stealth features. These aircraft featured advanced radar and network-centric warfare capabilities.",
      keyTechnologies: ["AESA radar", "Supercruise", "Enhanced avionics", "Limited stealth features"],
      exampleJets: [
        { name: "Eurofighter Typhoon", country: "Europe", flag: "🇪🇺" },
        { name: "F/A-18E/F Super Hornet", country: "USA", flag: "🇺🇸" },
        { name: "Rafale", country: "France", flag: "🇫🇷" },
      ],
      icon: Shield,
      color: "text-orange-500",
    },
    {
      id: "5th-gen",
      year: 2005,
      generation: "5th Generation",
      title: "Stealth and Sensor Fusion",
      description:
        "Fifth-generation fighters represent the current pinnacle of fighter technology with stealth capabilities, sensor fusion, and network-centric warfare. These aircraft can operate in contested environments.",
      keyTechnologies: ["Stealth technology", "Sensor fusion", "Supercruise", "Advanced networking"],
      exampleJets: [
        { name: "F-22 Raptor", country: "USA", flag: "🇺🇸" },
        { name: "F-35 Lightning II", country: "USA", flag: "🇺🇸" },
        { name: "J-20", country: "China", flag: "🇨🇳" },
        { name: "Su-57", country: "Russia", flag: "🇷🇺" },
      ],
      icon: Rocket,
      color: "text-red-500",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Fighter Jet Evolution Timeline</h1>
        <p className="text-lg text-muted-foreground text-pretty">
          Explore the technological evolution of fighter aircraft from the first jets to modern stealth fighters
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-0.5" />

        {/* Timeline Events */}
        <div className="space-y-12">
          {timelineEvents.map((event, index) => {
            const Icon = event.icon
            const isLeft = index % 2 === 0

            return (
              <div key={event.id} className="relative">
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-card border-2 border-border rounded-full flex items-center justify-center transform md:-translate-x-4 z-10">
                  <Icon className={`h-4 w-4 ${event.color}`} />
                </div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 ${isLeft ? "md:pr-8 md:text-right" : "md:pl-8 md:ml-1/2"}`}>
                  <Card
                    className={`border-border bg-card hover:shadow-lg transition-all duration-300 cursor-pointer ${
                      selectedGeneration === event.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedGeneration(selectedGeneration === event.id ? null : event.id)}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <Badge variant="outline" className="mb-2">
                            {event.year}
                          </Badge>
                          <CardTitle className="text-xl text-balance">{event.generation}</CardTitle>
                          <h3 className="text-lg font-semibold text-muted-foreground">{event.title}</h3>
                        </div>
                        <Icon className={`h-8 w-8 ${event.color}`} />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-pretty leading-relaxed">{event.description}</p>

                      {/* Key Technologies */}
                      <div>
                        <h4 className="font-semibold mb-2">Key Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {event.keyTechnologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Example Jets */}
                      <div>
                        <h4 className="font-semibold mb-2">Notable Aircraft</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                          {event.exampleJets.map((jet) => (
                            <div
                              key={jet.name}
                              className="flex items-center gap-2 p-2 rounded bg-muted/50 hover:bg-muted transition-colors"
                            >
                              <span className="text-lg">{jet.flag}</span>
                              <div className="min-w-0">
                                <div className="font-medium text-sm truncate">{jet.name}</div>
                                <div className="text-xs text-muted-foreground">{jet.country}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Expanded Content */}
                      {selectedGeneration === event.id && (
                        <div className="pt-4 border-t border-border space-y-4 animate-fade-in-up">
                          <div>
                            <h4 className="font-semibold mb-2">Technological Impact</h4>
                            <p className="text-sm text-muted-foreground">
                              {event.generation === "1st Generation" &&
                                "The introduction of jet engines revolutionized aviation, providing unprecedented speed and altitude capabilities that rendered propeller-driven fighters obsolete."}
                              {event.generation === "2nd Generation" &&
                                "Breaking the sound barrier opened new tactical possibilities and required fundamental changes in aircraft design, pilot training, and combat doctrine."}
                              {event.generation === "3rd Generation" &&
                                "Multi-role capabilities transformed air forces by reducing the number of specialized aircraft types needed, improving operational flexibility and cost-effectiveness."}
                              {event.generation === "4th Generation" &&
                                "Fly-by-wire technology enabled unprecedented maneuverability and allowed aircraft to be designed with inherently unstable configurations for improved performance."}
                              {event.generation === "4.5 Generation" &&
                                "Advanced sensors and networking capabilities created the foundation for network-centric warfare, where information sharing became as important as individual aircraft performance."}
                              {event.generation === "5th Generation" &&
                                "Stealth technology and sensor fusion represent the current pinnacle of fighter design, enabling operations in heavily defended airspace and providing unprecedented situational awareness."}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              Learn More
                            </Button>
                            <Button variant="outline" size="sm">
                              View Aircraft
                            </Button>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Future Generations */}
      <div className="mt-16">
        <Card className="border-border bg-card border-dashed">
          <CardContent className="text-center py-12">
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="text-xl font-semibold mb-2">6th Generation and Beyond</h3>
            <p className="text-muted-foreground mb-4">
              Future fighter generations will likely feature artificial intelligence, directed energy weapons, and
              hypersonic capabilities
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Badge variant="outline">AI-Assisted Combat</Badge>
              <Badge variant="outline">Directed Energy Weapons</Badge>
              <Badge variant="outline">Hypersonic Flight</Badge>
              <Badge variant="outline">Unmanned Variants</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
