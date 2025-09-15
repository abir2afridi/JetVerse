"use client"

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts"

interface PerformanceChartProps {
  data: {
    speed: number
    range: number
    ceiling: number
    agility: number
    stealth: number
  }
}

export function PerformanceChart({ data }: PerformanceChartProps) {
  const chartData = [
    {
      subject: "Speed",
      value: Math.round((data.speed / 3) * 100),
      fullMark: 100,
    },
    {
      subject: "Range",
      value: Math.round((data.range / 6000) * 100),
      fullMark: 100,
    },
    {
      subject: "Ceiling",
      value: Math.round((data.ceiling / 25000) * 100),
      fullMark: 100,
    },
    {
      subject: "Agility",
      value: data.agility,
      fullMark: 100,
    },
    {
      subject: "Stealth",
      value: data.stealth,
      fullMark: 100,
    },
  ]

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={chartData}>
          <PolarGrid className="stroke-muted" />
          <PolarAngleAxis dataKey="subject" className="text-xs fill-muted-foreground" />
          <PolarRadiusAxis angle={90} domain={[0, 100]} className="text-xs fill-muted-foreground" tickCount={5} />
          <Radar
            name="Performance"
            dataKey="value"
            stroke="hsl(var(--primary))"
            fill="hsl(var(--primary))"
            fillOpacity={0.3}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
