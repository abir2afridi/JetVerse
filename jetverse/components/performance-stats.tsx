"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Zap, Gauge, Plane, Target, Shield, Radar } from "lucide-react"

interface StatCardProps {
  icon: React.ReactNode
  title: string
  value: string
  subtitle: string
  progress: number
  delay: number
  color: "primary" | "accent" | "destructive" | "secondary"
}

function StatCard({ icon, title, value, subtitle, progress, delay, color }: StatCardProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0)
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setAnimatedProgress(progress)
      }, delay)
      return () => clearTimeout(timer)
    }
  }, [inView, progress, delay])

  const colorClasses = {
    primary: "text-primary border-primary/20 bg-primary/5",
    accent: "text-accent border-accent/20 bg-accent/5",
    destructive: "text-destructive border-destructive/20 bg-destructive/5",
    secondary: "text-secondary border-secondary/20 bg-secondary/5"
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ 
        opacity: inView ? 1 : 0, 
        y: inView ? 0 : 50,
        scale: inView ? 1 : 0.9
      }}
      transition={{ duration: 0.6, delay: delay / 1000 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="h-full"
    >
      <Card className={`h-full transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 border-border bg-card hover:border-primary/30 ${colorClasses[color]}`}>
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: delay / 1000 }}
            >
              {icon}
            </motion.div>
            <Badge variant="outline" className="text-xs">
              {subtitle}
            </Badge>
          </div>
          <CardTitle className="font-heading text-lg text-balance">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: inView ? 1 : 0.8, opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.4, delay: (delay + 200) / 1000 }}
          >
            <div className="text-2xl font-bold font-heading mb-2">
              {value}
            </div>
          </motion.div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Performance</span>
              <span className="font-medium">{animatedProgress}%</span>
            </div>
            <Progress 
              value={animatedProgress} 
              className="h-2 transition-all duration-1000"
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function PerformanceStats() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const stats = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Top Speed Record",
      value: "Mach 3.3",
      subtitle: "SR-71 Blackbird",
      progress: 95,
      color: "primary" as const,
      delay: 200
    },
    {
      icon: <Gauge className="h-6 w-6" />,
      title: "Service Ceiling",
      value: "25,908 m",
      subtitle: "MiG-25 Foxbat",
      progress: 88,
      color: "accent" as const,
      delay: 400
    },
    {
      icon: <Plane className="h-6 w-6" />,
      title: "Combat Range",
      value: "5,500 km",
      subtitle: "J-20 Mighty Dragon",
      progress: 82,
      color: "destructive" as const,
      delay: 600
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Precision Strike",
      value: "99.8%",
      subtitle: "Modern Avionics",
      progress: 99,
      color: "primary" as const,
      delay: 800
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Stealth Rating",
      value: "0.001 m²",
      subtitle: "F-22 Raptor RCS",
      progress: 96,
      color: "accent" as const,
      delay: 1000
    },
    {
      icon: <Radar className="h-6 w-6" />,
      title: "Detection Range",
      value: "400+ km",
      subtitle: "AESA Radar",
      progress: 90,
      color: "secondary" as const,
      delay: 1200
    }
  ]

  return (
    <motion.section 
      ref={ref}
      className="py-16 bg-gradient-to-b from-muted/20 to-background"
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
            Performance Benchmarks
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Discover the extraordinary capabilities that define modern fighter aircraft
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.title}
              icon={stat.icon}
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              progress={stat.progress}
              delay={stat.delay}
              color={stat.color}
            />
          ))}
        </div>

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary/10 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, -100],
                opacity: [0, 0.5, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      </div>
    </motion.section>
  )
}
