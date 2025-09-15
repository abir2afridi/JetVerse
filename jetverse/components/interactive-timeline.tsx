"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Plane } from "lucide-react"
import Link from "next/link"

interface TimelineEvent {
  year: number
  title: string
  description: string
  jets: string[]
  category: "generation" | "milestone" | "conflict"
  image?: string
}

const timelineEvents: TimelineEvent[] = [
  {
    year: 1945,
    title: "Jet Age Begins",
    description: "First operational jet fighters enter service, revolutionizing aerial warfare",
    jets: ["Me 262", "Gloster Meteor"],
    category: "generation",
  },
  {
    year: 1950,
    title: "Korean War Jets",
    description: "First major jet-vs-jet combat operations in the Korean War",
    jets: ["F-86 Sabre", "MiG-15"],
    category: "conflict",
  },
  {
    year: 1960,
    title: "Supersonic Era",
    description: "Second generation fighters achieve sustained supersonic flight",
    jets: ["F-104 Starfighter", "MiG-21"],
    category: "generation",
  },
  {
    year: 1970,
    title: "Multirole Revolution",
    description: "Third generation fighters combine air-to-air and air-to-ground capabilities",
    jets: ["F-4 Phantom II", "MiG-23"],
    category: "generation",
  },
  {
    year: 1980,
    title: "Advanced Avionics",
    description: "Fourth generation introduces fly-by-wire and advanced radar systems",
    jets: ["F-16 Fighting Falcon", "F/A-18 Hornet"],
    category: "generation",
  },
  {
    year: 2005,
    title: "Stealth Dominance",
    description: "Fifth generation stealth fighters enter operational service",
    jets: ["F-22 Raptor", "F-35 Lightning II"],
    category: "generation",
  },
]

export function InteractiveTimeline() {
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null)
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <motion.section 
      ref={ref}
      className="py-16 bg-gradient-to-b from-background to-muted/20"
      initial={{ opacity: 0 }}
      animate={{ opacity: inView ? 1 : 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center space-y-4 mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.h2 
            className="font-heading text-3xl md:text-4xl font-bold text-balance"
            animate={{ 
              backgroundPosition: inView ? ["0%", "100%"] : "0%",
            }}
            style={{
              background: "linear-gradient(90deg, currentColor 0%, #4f91d2 50%, currentColor 100%)",
              backgroundSize: "200% 100%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text"
            }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
          >
            Evolution of Air Power
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Journey through the generations of fighter aircraft development
          </motion.p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary via-accent to-primary rounded-full"
            initial={{ height: 0 }}
            animate={{ height: inView ? "100%" : 0 }}
            transition={{ duration: 2, delay: 0.5 }}
          />

          <div className="space-y-16">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.year}
                className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                animate={{ 
                  opacity: inView ? 1 : 0, 
                  x: inView ? 0 : (index % 2 === 0 ? -100 : 100)
                }}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.2 }}
              >
                <div className="flex-1 px-8">
                  <motion.div
                    whileHover={{ scale: 1.02, y: -4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card 
                      className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 border-border bg-card hover:border-primary/30 ${
                        selectedEvent?.year === event.year ? 'border-primary shadow-lg shadow-primary/20' : ''
                      }`}
                      onClick={() => setSelectedEvent(selectedEvent?.year === event.year ? null : event)}
                    >
                      <CardHeader className="space-y-3">
                        <div className="flex items-center justify-between">
                          <motion.div
                            className="flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                          >
                            <Calendar className="h-5 w-5 text-primary" />
                            <span className="font-heading text-2xl font-bold text-primary">
                              {event.year}
                            </span>
                          </motion.div>
                          <Badge 
                            variant={
                              event.category === 'generation' ? 'default' :
                              event.category === 'milestone' ? 'secondary' : 'destructive'
                            }
                            className="capitalize"
                          >
                            {event.category}
                          </Badge>
                        </div>
                        <CardTitle className="font-heading text-xl text-balance">
                          {event.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground text-pretty leading-relaxed">
                          {event.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {event.jets.map((jet) => (
                            <motion.div
                              key={jet}
                              whileHover={{ scale: 1.1, y: -2 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Badge variant="outline" className="text-xs hover:bg-primary/10 transition-colors cursor-pointer">
                                <Plane className="h-3 w-3 mr-1" />
                                {jet}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                        
                        {selectedEvent?.year === event.year && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="pt-4 border-t border-border"
                          >
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="flex-1">
                                Learn More
                                <ArrowRight className="h-3 w-3 ml-1" />
                              </Button>
                              <Button size="sm" asChild>
                                <Link href="/jets">
                                  View Jets
                                </Link>
                              </Button>
                            </div>
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                {/* Timeline node */}
                <motion.div
                  className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-primary border-4 border-background shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: inView ? 1 : 0 }}
                  transition={{ duration: 0.4, delay: 1 + index * 0.2 }}
                  whileHover={{ scale: 1.2 }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  >
                    <Plane className="h-5 w-5 text-primary-foreground" />
                  </motion.div>
                </motion.div>

                <div className="flex-1 px-8" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
          transition={{ duration: 0.6, delay: 2 }}
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              variant="outline"
              asChild
              className="font-heading bg-transparent relative overflow-hidden group"
            >
              <Link href="/timeline">
                Explore Full Timeline
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight className="h-4 w-4 ml-2" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 bg-primary/10"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}
