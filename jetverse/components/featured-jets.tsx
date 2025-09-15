"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Zap, Shield, Target } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Link from "next/link"

export function FeaturedJets() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })
  const featuredJets = [
    {
      id: "f-22-raptor",
      name: "F-22 Raptor",
      country: "USA",
      flag: "🇺🇸",
      generation: "5th Gen",
      role: "Air Superiority",
      topSpeed: "Mach 2.25",
      status: "Active",
      image: "/f-22-raptor-stealth-fighter-jet.jpg",
      description: "The world's most advanced air superiority fighter with unmatched stealth capabilities.",
      highlights: ["Stealth", "Supercruise", "Advanced Avionics"],
    },
    {
      id: "su-57-felon",
      name: "Su-57 Felon",
      country: "Russia",
      flag: "🇷🇺",
      generation: "5th Gen",
      role: "Multirole",
      topSpeed: "Mach 2.0",
      status: "Active",
      image: "/su-57-felon-russian-stealth-fighter.jpg",
      description: "Russia's answer to 5th generation fighters with advanced maneuverability.",
      highlights: ["Stealth", "Supermaneuverability", "Long Range"],
    },
    {
      id: "f-35-lightning",
      name: "F-35 Lightning II",
      country: "USA",
      flag: "🇺🇸",
      generation: "5th Gen",
      role: "Multirole",
      topSpeed: "Mach 1.6",
      status: "Active",
      image: "/f-35-lightning-ii-multirole-stealth-fighter.jpg",
      description: "The most versatile 5th generation fighter with three variants for different missions.",
      highlights: ["VTOL Capable", "Sensor Fusion", "Network Warfare"],
    },
  ]

  return (
    <motion.section 
      ref={ref}
      className="py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: inView ? 1 : 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center space-y-4 mb-12"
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
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          >
            Featured Fighter Jets
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Explore the most advanced and iconic fighter jets that define modern air warfare
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredJets.map((jet, index) => (
            <motion.div
              key={jet.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ 
                opacity: inView ? 1 : 0, 
                y: inView ? 0 : 50,
                scale: inView ? 1 : 0.9
              }}
              transition={{ 
                duration: 0.6, 
                delay: inView ? index * 0.2 : 0,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                rotateY: 5
              }}
              className="perspective-1000"
            >
              <Card className="group hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 border-border bg-card hover:border-primary/30 overflow-hidden h-full">
              <div className="relative overflow-hidden rounded-t-lg">
                <motion.img
                  src={jet.image || "/placeholder.svg"}
                  alt={jet.name}
                  className="w-full h-48 object-cover transition-transform duration-500"
                  whileHover={{ scale: 1.1, rotateZ: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                <motion.div 
                  className="absolute top-4 left-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -20 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Badge variant="secondary" className="bg-background/90 backdrop-blur">
                    {jet.generation}
                  </Badge>
                </motion.div>
                <motion.div 
                  className="absolute top-4 right-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 20 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Badge
                    variant={jet.status === "Active" ? "default" : "secondary"}
                    className={jet.status === "Active" ? "bg-green-600 hover:bg-green-700" : ""}
                  >
                    {jet.status}
                  </Badge>
                </motion.div>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CardTitle className="font-heading text-xl text-balance">{jet.name}</CardTitle>
                  </motion.div>
                  <motion.span 
                    className="text-2xl"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  >
                    {jet.flag}
                  </motion.span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Target className="h-4 w-4" />
                    {jet.role}
                  </span>
                  <span className="flex items-center gap-1">
                    <Zap className="h-4 w-4" />
                    {jet.topSpeed}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground text-pretty leading-relaxed">{jet.description}</p>

                <div className="flex flex-wrap gap-2">
                  {jet.highlights.map((highlight, hIndex) => (
                    <motion.div
                      key={highlight}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0.8 }}
                      transition={{ delay: 0.6 + index * 0.1 + hIndex * 0.05 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      <Badge variant="outline" className="text-xs hover:bg-primary/10 transition-colors cursor-pointer">
                        {highlight}
                      </Badge>
                    </motion.div>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <motion.div 
                    className="flex-1"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button asChild className="w-full font-heading relative overflow-hidden group">
                      <Link href={`/jets/${jet.id}`}>
                        View Details
                        <motion.div
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </motion.div>
                        <motion.div
                          className="absolute inset-0 bg-primary/20"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.6 }}
                        />
                      </Link>
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Button variant="outline" size="sm" className="bg-transparent relative overflow-hidden group">
                      <Shield className="h-4 w-4" />
                      <motion.div
                        className="absolute inset-0 bg-primary/10"
                        initial={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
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
              <Link href="/jets">
                View All Fighter Jets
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
