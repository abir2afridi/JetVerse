"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ComparisonChart } from "@/components/comparison-chart"
import { ComparisonTable } from "@/components/comparison-table"
import { RotateCcw, Share2, Download, ArrowRight } from "lucide-react"
import { jetDatabase, type Jet } from "@/lib/jet-database"
import Link from "next/link"

export function JetComparison() {
  const [jetA, setJetA] = useState<Jet | null>(null)
  const [jetB, setJetB] = useState<Jet | null>(null)

  const resetComparison = () => {
    setJetA(null)
    setJetB(null)
  }

  const switchJets = () => {
    const temp = jetA
    setJetA(jetB)
    setJetB(temp)
  }

  const getPerformanceData = (jet: Jet) => ({
    speed: Number.parseFloat(jet.topSpeed.replace("Mach ", "")),
    range: Number.parseInt(jet.range.replace(/[^\d]/g, "")),
    ceiling: Number.parseInt(jet.serviceceiling.replace(/[^\d]/g, "")),
    agility: jet.generation === "5th Gen" ? 95 : jet.generation === "4.5 Gen" ? 85 : 75,
    stealth: jet.stealth ? 90 : 20,
  })

  const getComparisonVerdict = () => {
    if (!jetA || !jetB) return null

    const dataA = getPerformanceData(jetA)
    const dataB = getPerformanceData(jetB)

    let scoreA = 0
    let scoreB = 0

    if (dataA.speed > dataB.speed) scoreA++
    else if (dataB.speed > dataA.speed) scoreB++

    if (dataA.range > dataB.range) scoreA++
    else if (dataB.range > dataA.range) scoreB++

    if (dataA.ceiling > dataB.ceiling) scoreA++
    else if (dataB.ceiling > dataA.ceiling) scoreB++

    if (dataA.agility > dataB.agility) scoreA++
    else if (dataB.agility > dataA.agility) scoreB++

    if (dataA.stealth > dataB.stealth) scoreA++
    else if (dataB.stealth > dataA.stealth) scoreB++

    return { scoreA, scoreB, total: 5 }
  }

  const verdict = getComparisonVerdict()

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Fighter Jet Comparison</h1>
        <p className="text-lg text-muted-foreground text-pretty">
          Compare specifications, performance, and capabilities side-by-side
        </p>
      </div>

      {/* Jet Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Select First Jet</CardTitle>
          </CardHeader>
          <CardContent>
            <Select
              value={jetA?.id || ""}
              onValueChange={(value) => setJetA(jetDatabase.find((j) => j.id === value) || null)}
            >
              <SelectTrigger className="bg-background border-border">
                <SelectValue placeholder="Choose a fighter jet..." />
              </SelectTrigger>
              <SelectContent>
                {jetDatabase.map((jet) => (
                  <SelectItem key={jet.id} value={jet.id}>
                    <div className="flex items-center gap-2">
                      <span>{jet.flag}</span>
                      <span>{jet.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {jetA && (
              <div className="mt-4 p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{jetA.flag}</span>
                  <div>
                    <h3 className="font-semibold text-balance">{jetA.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="text-base" aria-hidden title={jetA.country}>{jetA.flag}</span>
                      <span>{jetA.country}</span>
                      <span>•</span>
                      <span>{jetA.generation}</span>
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline">{jetA.role}</Badge>
                  <Badge variant={jetA.status === "Active" ? "default" : "secondary"}>{jetA.status}</Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Select Second Jet</CardTitle>
          </CardHeader>
          <CardContent>
            <Select
              value={jetB?.id || ""}
              onValueChange={(value) => setJetB(jetDatabase.find((j) => j.id === value) || null)}
            >
              <SelectTrigger className="bg-background border-border">
                <SelectValue placeholder="Choose a fighter jet..." />
              </SelectTrigger>
              <SelectContent>
                {jetDatabase.map((jet) => (
                  <SelectItem key={jet.id} value={jet.id}>
                    <div className="flex items-center gap-2">
                      <span>{jet.flag}</span>
                      <span>{jet.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {jetB && (
              <div className="mt-4 p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{jetB.flag}</span>
                  <div>
                    <h3 className="font-semibold text-balance">{jetB.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="text-base" aria-hidden title={jetB.country}>{jetB.flag}</span>
                      <span>{jetB.country}</span>
                      <span>•</span>
                      <span>{jetB.generation}</span>
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline">{jetB.role}</Badge>
                  <Badge variant={jetB.status === "Active" ? "default" : "secondary"}>{jetB.status}</Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Control Buttons */}
      {(jetA || jetB) && (
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          <Button variant="outline" onClick={resetComparison}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          {jetA && jetB && (
            <>
              <Button variant="outline" onClick={switchJets}>
                Switch Jets
              </Button>
              <Button variant="outline">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </>
          )}
        </div>
      )}

      {/* Comparison Content */}
      {jetA && jetB ? (
        <div className="space-y-8">
          {/* Performance Chart */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Performance Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <ComparisonChart jetA={jetA} jetB={jetB} />
            </CardContent>
          </Card>

          {/* Detailed Comparison Table */}
          <ComparisonTable jetA={jetA} jetB={jetB} />

          {/* Verdict */}
          {verdict && (
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>Comparison Verdict</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{verdict.scoreA}</div>
                      <div className="text-sm text-muted-foreground">{jetA.name}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg text-muted-foreground">vs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{verdict.scoreB}</div>
                      <div className="text-sm text-muted-foreground">{jetB.name}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    {verdict.scoreA > verdict.scoreB
                      ? `${jetA.name} outperforms ${jetB.name} in ${verdict.scoreA} out of ${verdict.total} categories`
                      : verdict.scoreB > verdict.scoreA
                        ? `${jetB.name} outperforms ${jetA.name} in ${verdict.scoreB} out of ${verdict.total} categories`
                        : "Both jets show comparable performance across all categories"}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        <Card className="border-border bg-card">
          <CardContent className="text-center py-12">
            <div className="text-6xl mb-4">⚔️</div>
            <h3 className="text-xl font-semibold mb-2">Ready for Comparison</h3>
            <p className="text-muted-foreground mb-6">Select two fighter jets above to begin detailed comparison</p>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Popular comparisons:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setJetA(jetDatabase.find((j) => j.id === "f-22-raptor") || null)
                    setJetB(jetDatabase.find((j) => j.id === "su-57-felon") || null)
                  }}
                >
                  F-22 vs Su-57
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setJetA(jetDatabase.find((j) => j.id === "f-35-lightning") || null)
                    setJetB(jetDatabase.find((j) => j.id === "f-16-fighting-falcon") || null)
                  }}
                >
                  F-35 vs F-16
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setJetA(jetDatabase.find((j) => j.id === "eurofighter-typhoon") || null)
                    setJetB(jetDatabase.find((j) => j.id === "j-20-mighty-dragon") || null)
                  }}
                >
                  Typhoon vs J-20
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Links */}
      {jetA && jetB && (
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground mb-4">Want to learn more about these jets?</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Button variant="outline" asChild>
              <Link href={`/jets/${jetA.id}`}>
                View {jetA.name} Details
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={`/jets/${jetB.id}`}>
                View {jetB.name} Details
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
