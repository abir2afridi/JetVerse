"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from "recharts"
import type { Jet } from "@/lib/jet-database"

interface ComparisonChartProps {
  jetA: Jet
  jetB: Jet
}

export function ComparisonChart({ jetA, jetB }: ComparisonChartProps) {
  const [animationComplete, setAnimationComplete] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const timer = setTimeout(() => setAnimationComplete(true), 800)
    return () => clearTimeout(timer)
  }, [jetA, jetB])

  const getPerformanceData = (jet: Jet) => ({
    speed: Number.parseFloat(jet.topSpeed.replace("Mach ", "")),
    range: Number.parseInt(jet.range.replace(/[^\d]/g, "")),
    ceiling: Number.parseInt(jet.serviceceiling.replace(/[^\d]/g, "")),
    agility: jet.generation === "5th Gen" ? 95 : jet.generation === "4.5 Gen" ? 85 : 75,
    stealth: jet.stealth ? 90 : 20,
  })

  const dataA = getPerformanceData(jetA)
  const dataB = getPerformanceData(jetB)

  const chartData = [
    {
      subject: "Speed",
      [jetA.name]: Math.round((dataA.speed / 3) * 100),
      [jetB.name]: Math.round((dataB.speed / 3) * 100),
      fullMark: 100,
    },
    {
      subject: "Range",
      [jetA.name]: Math.round((dataA.range / 6000) * 100),
      [jetB.name]: Math.round((dataB.range / 6000) * 100),
      fullMark: 100,
    },
    {
      subject: "Ceiling",
      [jetA.name]: Math.round((dataA.ceiling / 25000) * 100),
      [jetB.name]: Math.round((dataB.ceiling / 25000) * 100),
      fullMark: 100,
    },
    {
      subject: "Agility",
      [jetA.name]: dataA.agility,
      [jetB.name]: dataB.agility,
      fullMark: 100,
    },
    {
      subject: "Stealth",
      [jetA.name]: dataA.stealth,
      [jetB.name]: dataB.stealth,
      fullMark: 100,
    },
  ]

  return (
    <motion.div 
      className="h-96 relative"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-lg"
        animate={{ 
          background: [
            "linear-gradient(135deg, rgba(79, 145, 210, 0.05) 0%, transparent 50%, rgba(217, 193, 0, 0.05) 100%)",
            "linear-gradient(135deg, rgba(217, 193, 0, 0.05) 0%, transparent 50%, rgba(79, 145, 210, 0.05) 100%)",
            "linear-gradient(135deg, rgba(79, 145, 210, 0.05) 0%, transparent 50%, rgba(217, 193, 0, 0.05) 100%)"
          ]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={chartData}>
          <PolarGrid 
            className="stroke-muted" 
            stroke="hsl(var(--muted-foreground))"
            strokeOpacity={0.3}
          />
          <PolarAngleAxis 
            dataKey="subject" 
            className="text-xs fill-muted-foreground font-heading" 
          />
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, 100]} 
            className="text-xs fill-muted-foreground" 
            tickCount={5}
            stroke="hsl(var(--muted-foreground))"
            strokeOpacity={0.2}
          />
          <Radar
            name={`${jetA.flag} ${jetA.name}`}
            dataKey={jetA.name}
            stroke="hsl(var(--primary))"
            fill="hsl(var(--primary))"
            fillOpacity={animationComplete ? 0.25 : 0}
            strokeWidth={3}
            className="transition-all duration-1000 drop-shadow-lg"
            dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
          />
          <Radar
            name={`${jetB.flag} ${jetB.name}`}
            dataKey={jetB.name}
            stroke="hsl(var(--accent))"
            fill="hsl(var(--accent))"
            fillOpacity={animationComplete ? 0.25 : 0}
            strokeWidth={3}
            className="transition-all duration-1000 drop-shadow-lg"
            dot={{ fill: "hsl(var(--accent))", strokeWidth: 2, r: 4 }}
          />
          <Legend
            wrapperStyle={{
              fontFamily: "var(--font-heading)",
              fontSize: "14px",
              color: "hsl(var(--foreground))"
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
      
      {/* Performance indicators */}
      <div className="absolute top-4 right-4 space-y-2">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="font-heading">{jetA.flag} {jetA.name}</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 rounded-full bg-accent" />
          <span className="font-heading">{jetB.flag} {jetB.name}</span>
        </div>
      </div>
    </motion.div>
  )
}

