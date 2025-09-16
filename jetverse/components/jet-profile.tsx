"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Share2,
  Plus,
  Zap,
  Calendar,
  Factory,
  Target,
  Radar,
  Fuel,
  Gauge,
  AlertTriangle,
  Star,
} from "lucide-react"
import Link from "next/link"
import type { Jet } from "@/lib/jet-database"
import { PerformanceChart } from "@/components/performance-chart"
import { JetGallery } from "@/components/jet-gallery"

interface JetProfileProps {
  jet: Jet
}

export function JetProfile({ jet }: JetProfileProps) {
  const [activeTab, setActiveTab] = useState("overview")

  const performanceData = {
    speed: Number.parseFloat(jet.topSpeed.replace("Mach ", "")),
    range: Number.parseInt(jet.range.replace(/[^\d]/g, "")),
    ceiling: Number.parseInt(jet.serviceceiling.replace(/[^\d]/g, "")),
    agility: jet.generation === "5th Gen" ? 95 : jet.generation === "4.5 Gen" ? 85 : 75,
    stealth: jet.stealth ? 90 : 20,
  }

  // Prefer explicit jet.image; otherwise, use a safe external source based on the jet name
  const fallbackExternal = `https://source.unsplash.com/1200x600/?${encodeURIComponent(jet.name + " fighter jet")}`
  const imageUrl = jet.image || fallbackExternal

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/jets">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jets
          </Link>
        </Button>
      </div>

      {/* Hero Section */}
      <div className="relative mb-8 rounded-lg overflow-hidden">
        <div className="h-64 md:h-96 relative">
          <img
            src={imageUrl}
            alt={jet.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement
              if (img.src.endsWith("placeholder.jpg")) return
              img.src = "/placeholder.jpg"
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          {/* Image source link */}
          <div className="absolute bottom-2 right-2">
            <a
              href={imageUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs px-2 py-1 rounded bg-background/70 backdrop-blur border border-border hover:bg-background/90"
              title="Open image source"
            >
              Open image source
            </a>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance">{jet.name}</h1>
                <span className="text-3xl">{jet.flag}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-background/90 backdrop-blur">
                  {jet.generation}
                </Badge>
                <Badge variant={jet.status === "Active" ? "default" : "secondary"}>{jet.status}</Badge>
                <Badge variant="outline" className="bg-background/90 backdrop-blur">
                  {jet.role}
                </Badge>
                <Badge variant="outline" className="bg-background/90 backdrop-blur inline-flex items-center gap-1">
                  <span className="flag-emoji" title={jet.country}>{jet.flag}</span>
                  <span>{jet.country}</span>
                </Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Compare
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 bg-card">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="weapons">Weapons</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
          <TabsTrigger value="gallery">Gallery</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Description */}
            <Card className="lg:col-span-2 border-violet-500/30 bg-violet-500/10">
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty leading-relaxed">{jet.description}</p>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border-sky-500/30 bg-sky-500/10">
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Zap className="h-4 w-4" />
                      <span>Top Speed</span>
                    </div>
                    <div className="font-semibold">{jet.topSpeed}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Fuel className="h-4 w-4" />
                      <span>Range</span>
                    </div>
                    <div className="font-semibold">{jet.range}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>First Flight</span>
                    </div>
                    <div className="font-semibold">{jet.firstFlight}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Factory className="h-4 w-4" />
                      <span>Manufacturer</span>
                    </div>
                    <div className="font-semibold text-sm">{jet.manufacturer}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Specifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-indigo-500/30 bg-indigo-500/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gauge className="h-5 w-5" />
                  Performance Specifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Top Speed:</span>
                    <div className="font-semibold">{jet.topSpeed}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Cruise Speed:</span>
                    <div className="font-semibold">{jet.cruiseSpeed}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Range:</span>
                    <div className="font-semibold">{jet.range}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Service Ceiling:</span>
                    <div className="font-semibold">{jet.serviceceiling}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Empty Weight:</span>
                    <div className="font-semibold">{jet.weight}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Engine:</span>
                    <div className="font-semibold text-xs">{jet.engine}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Radar className="h-5 w-5" />
                  Avionics & Systems
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-muted-foreground">Radar System:</span>
                    <div className="font-semibold text-sm">{jet.radar}</div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Stealth Capability:</span>
                    <div className="flex items-center gap-2">
                      <Badge variant={jet.stealth ? "default" : "secondary"}>
                        {jet.stealth ? "Stealth" : "Conventional"}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Avionics:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {jet.avionics.map((system) => (
                        <Badge key={system} variant="outline" className="text-xs">
                          {system}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-cyan-500/30 bg-cyan-500/10">
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <PerformanceChart data={performanceData} />
              </CardContent>
            </Card>

            <Card className="border-amber-500/30 bg-amber-500/10">
              <CardHeader>
                <CardTitle>Capability Ratings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Speed</span>
                      <span>{Math.round((performanceData.speed / 3) * 100)}%</span>
                    </div>
                    <Progress value={(performanceData.speed / 3) * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Range</span>
                      <span>{Math.round((performanceData.range / 6000) * 100)}%</span>
                    </div>
                    <Progress value={(performanceData.range / 6000) * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Agility</span>
                      <span>{performanceData.agility}%</span>
                    </div>
                    <Progress value={performanceData.agility} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Stealth</span>
                      <span>{performanceData.stealth}%</span>
                    </div>
                    <Progress value={performanceData.stealth} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Weapons Tab */}
        <TabsContent value="weapons" className="space-y-6">
          <Card className="border-rose-500/30 bg-rose-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Weapons & Armament
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Primary Weapons</h4>
                  <div className="space-y-2">
                    {jet.weapons.map((weapon) => (
                      <div key={weapon} className="flex items-center gap-2 p-2 rounded bg-muted/50">
                        <Target className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{weapon}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Engine & Thrust</h4>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-muted-foreground">Engine Type:</span>
                      <div className="font-medium text-sm">{jet.engine}</div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Thrust:</span>
                      <div className="font-medium">{jet.thrust}</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-6">
          <Card className="border-slate-500/30 bg-slate-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Operational History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed text-pretty">{jet.operationalHistory}</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-amber-500/30 bg-amber-500/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-500">
                  <AlertTriangle className="h-5 w-5" />
                  Weaknesses & Limitations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {jet.weaknesses.map((weakness) => (
                    <div key={weakness} className="flex items-start gap-2 p-2 rounded bg-amber-500/10">
                      <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                      <span className="text-sm">{weakness}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-500/30 bg-green-500/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-500">
                  <Star className="h-5 w-5" />
                  Unique Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {jet.uniqueCapabilities.map((capability) => (
                    <div key={capability} className="flex items-start gap-2 p-2 rounded bg-green-500/10">
                      <Star className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                      <span className="text-sm">{capability}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Gallery Tab */}
        <TabsContent value="gallery" className="space-y-6">
          <JetGallery jetName={jet.name} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
