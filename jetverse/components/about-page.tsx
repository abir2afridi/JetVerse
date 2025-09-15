"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plane, Target, Database, Globe, Users, Heart, ExternalLink, Mail } from "lucide-react"
import Link from "next/link"

export function AboutPage() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const features = [
    {
      icon: <Database className="h-6 w-6" />,
      title: "Comprehensive Database",
      description: "Over 500+ fighter jets from 50+ countries with detailed specifications",
      color: "text-primary"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Advanced Comparisons",
      description: "Side-by-side performance analysis with interactive charts",
      color: "text-accent"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Global Coverage",
      description: "Aircraft from every major military aviation nation worldwide",
      color: "text-green-500"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Community Driven",
      description: "Built for aviation enthusiasts, researchers, and professionals",
      color: "text-blue-500"
    }
  ]

  const sources = [
    "Official Military Aviation Publications",
    "Jane's All the World's Aircraft",
    "International Institute for Strategic Studies",
    "Aviation Week & Space Technology",
    "Official Manufacturer Specifications",
    "Military Aviation Museums",
    "Defense Industry Reports",
    "Academic Aviation Research"
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <motion.div
        ref={ref}
        className="text-center mb-16"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1 
          className="font-heading text-4xl md:text-5xl font-bold mb-6 text-balance"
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
          About JetVerse
        </motion.h1>
        <motion.p 
          className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          The world's most comprehensive fighter jet encyclopedia, designed for aviation enthusiasts, 
          researchers, and anyone fascinated by military aviation technology.
        </motion.p>
      </motion.div>

      {/* Mission Statement */}
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <Card className="border-border bg-card/50 backdrop-blur">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <Heart className="h-6 w-6 text-red-500" />
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto">
              JetVerse was created to democratize access to comprehensive fighter jet information. 
              We believe that the fascinating world of military aviation should be accessible to everyone - 
              from curious students to seasoned professionals. Our platform combines cutting-edge web technology 
              with meticulously researched data to create an unparalleled educational resource.
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Features Grid */}
      <motion.div
        className="mb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        <h2 className="font-heading text-3xl font-bold text-center mb-8">What Makes JetVerse Special</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
              transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <Card className="h-full border-border bg-card hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:border-primary/30">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <motion.div
                      className={`${feature.color}`}
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    >
                      {feature.icon}
                    </motion.div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Technology Stack */}
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <Card className="border-border bg-card">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Built with Modern Technology</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                "Next.js 14", "React 18", "TypeScript", "Tailwind CSS", 
                "Framer Motion", "Recharts", "Vercel", "Responsive Design"
              ].map((tech) => (
                <motion.div
                  key={tech}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Badge variant="outline" className="text-sm hover:bg-primary/10 transition-colors">
                    {tech}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Research Sources */}
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.6, delay: 1.4 }}
      >
        <Card className="border-border bg-card">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Research Sources</CardTitle>
            <p className="text-muted-foreground">
              Our data is compiled from authoritative sources to ensure accuracy and reliability
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {sources.map((source, index) => (
                <motion.div
                  key={source}
                  className="flex items-center gap-2 p-2 rounded bg-muted/30"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -20 }}
                  transition={{ duration: 0.4, delay: 1.6 + index * 0.1 }}
                >
                  <ExternalLink className="h-4 w-4 text-primary" />
                  <span className="text-sm">{source}</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats */}
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.6, delay: 1.8 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "500+", label: "Fighter Jets" },
            { value: "50+", label: "Countries" },
            { value: "80+", label: "Years Covered" },
            { value: "24/7", label: "Available" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0.8 }}
              transition={{ duration: 0.5, delay: 2 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="border-border bg-card hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="font-heading text-3xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.6, delay: 2.2 }}
      >
        <Card className="border-border bg-gradient-to-r from-primary/10 to-accent/10">
          <CardContent className="p-8">
            <h3 className="font-heading text-2xl font-bold mb-4">Join the JetVerse Community</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Have suggestions for new jets to add? Found an error in our data? 
              We welcome contributions from aviation enthusiasts worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" asChild>
                  <Link href="/contact">
                    <Mail className="h-4 w-4 mr-2" />
                    Contact Us
                  </Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="outline" asChild>
                  <Link href="/jets">
                    <Plane className="h-4 w-4 mr-2" />
                    Explore Jets
                  </Link>
                </Button>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
