import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Minus } from "lucide-react"
import type { Jet } from "@/lib/jet-database"

interface ComparisonTableProps {
  jetA: Jet
  jetB: Jet
}

export function ComparisonTable({ jetA, jetB }: ComparisonTableProps) {
  const compareValues = (
    valueA: string | number,
    valueB: string | number,
    type: "number" | "speed" | "text" = "text",
  ) => {
    if (type === "number") {
      const numA = typeof valueA === "string" ? Number.parseInt(valueA.replace(/[^\d]/g, "")) : valueA
      const numB = typeof valueB === "string" ? Number.parseInt(valueB.replace(/[^\d]/g, "")) : valueB
      return numA > numB ? "A" : numB > numA ? "B" : "tie"
    }
    if (type === "speed") {
      const speedA = Number.parseFloat(valueA.toString().replace("Mach ", ""))
      const speedB = Number.parseFloat(valueB.toString().replace("Mach ", ""))
      return speedA > speedB ? "A" : speedB > speedA ? "B" : "tie"
    }
    return "tie"
  }

  const ComparisonIcon = ({ winner, position }: { winner: "A" | "B" | "tie"; position: "A" | "B" }) => {
    if (winner === "tie") return <Minus className="h-4 w-4 text-muted-foreground" />
    if (winner === position) return <CheckCircle className="h-4 w-4 text-green-500" />
    return <XCircle className="h-4 w-4 text-red-500" />
  }

  const sections = [
    {
      title: "Basic Information",
      rows: [
        { label: "Country", valueA: jetA.country, valueB: jetB.country, type: "text" as const },
        { label: "Manufacturer", valueA: jetA.manufacturer, valueB: jetB.manufacturer, type: "text" as const },
        { label: "Generation", valueA: jetA.generation, valueB: jetB.generation, type: "text" as const },
        { label: "Role", valueA: jetA.role, valueB: jetB.role, type: "text" as const },
        { label: "Status", valueA: jetA.status, valueB: jetB.status, type: "text" as const },
        { label: "First Flight", valueA: jetA.firstFlight, valueB: jetB.firstFlight, type: "number" as const },
      ],
    },
    {
      title: "Performance",
      rows: [
        { label: "Top Speed", valueA: jetA.topSpeed, valueB: jetB.topSpeed, type: "speed" as const },
        { label: "Cruise Speed", valueA: jetA.cruiseSpeed, valueB: jetB.cruiseSpeed, type: "speed" as const },
        { label: "Range", valueA: jetA.range, valueB: jetB.range, type: "number" as const },
        { label: "Service Ceiling", valueA: jetA.serviceceiling, valueB: jetB.serviceceiling, type: "number" as const },
        { label: "Empty Weight", valueA: jetA.weight, valueB: jetB.weight, type: "number" as const },
      ],
    },
    {
      title: "Engine & Systems",
      rows: [
        { label: "Engine", valueA: jetA.engine, valueB: jetB.engine, type: "text" as const },
        { label: "Thrust", valueA: jetA.thrust, valueB: jetB.thrust, type: "text" as const },
        { label: "Radar", valueA: jetA.radar, valueB: jetB.radar, type: "text" as const },
        {
          label: "Stealth",
          valueA: jetA.stealth ? "Yes" : "No",
          valueB: jetB.stealth ? "Yes" : "No",
          type: "text" as const,
        },
      ],
    },
  ]

  return (
    <div className="space-y-6">
      {sections.map((section) => (
        <Card key={section.title} className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">{section.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 font-medium">Specification</th>
                    <th className="text-center py-2 font-medium w-8"></th>
                    <th className="text-center py-2 font-medium">
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-lg">{jetA.flag}</span>
                        <span className="text-sm">{jetA.name}</span>
                      </div>
                    </th>
                    <th className="text-center py-2 font-medium w-8"></th>
                    <th className="text-center py-2 font-medium">
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-lg">{jetB.flag}</span>
                        <span className="text-sm">{jetB.name}</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {section.rows.map((row) => {
                    const winner = compareValues(row.valueA, row.valueB, row.type)
                    return (
                      <tr key={row.label} className="border-b border-border/50">
                        <td className="py-3 font-medium text-sm">{row.label}</td>
                        <td className="text-center py-3">
                          <ComparisonIcon winner={winner} position="A" />
                        </td>
                        <td className="text-center py-3">
                          <div className="text-sm">
                            {row.label === "Status" ? (
                              <Badge variant={row.valueA === "Active" ? "default" : "secondary"}>{row.valueA}</Badge>
                            ) : row.label === "Stealth" ? (
                              <Badge variant={row.valueA === "Yes" ? "default" : "secondary"}>{row.valueA}</Badge>
                            ) : row.label === "Country" ? (
                              <span className={winner === "A" ? "font-semibold text-green-600 inline-flex items-center gap-2" : "inline-flex items-center gap-2"}>
                                <span className="text-base" title={String(row.valueA)}>{jetA.flag}</span>
                                <span>{row.valueA}</span>
                              </span>
                            ) : (
                              <span className={winner === "A" ? "font-semibold text-green-600" : ""}>{row.valueA}</span>
                            )}
                          </div>
                        </td>
                        <td className="text-center py-3">
                          <ComparisonIcon winner={winner} position="B" />
                        </td>
                        <td className="text-center py-3">
                          <div className="text-sm">
                            {row.label === "Status" ? (
                              <Badge variant={row.valueB === "Active" ? "default" : "secondary"}>{row.valueB}</Badge>
                            ) : row.label === "Stealth" ? (
                              <Badge variant={row.valueB === "Yes" ? "default" : "secondary"}>{row.valueB}</Badge>
                            ) : row.label === "Country" ? (
                              <span className={winner === "B" ? "font-semibold text-green-600 inline-flex items-center gap-2" : "inline-flex items-center gap-2"}>
                                <span className="text-base" title={String(row.valueB)}>{jetB.flag}</span>
                                <span>{row.valueB}</span>
                              </span>
                            ) : (
                              <span className={winner === "B" ? "font-semibold text-green-600" : ""}>{row.valueB}</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Weapons Comparison */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Weapons Systems</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <span className="text-lg">{jetA.flag}</span>
                {jetA.name}
              </h4>
              <div className="space-y-2">
                {jetA.weapons.map((weapon) => (
                  <div key={weapon} className="text-sm p-2 rounded bg-muted/50">
                    {weapon}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <span className="text-lg">{jetB.flag}</span>
                {jetB.name}
              </h4>
              <div className="space-y-2">
                {jetB.weapons.map((weapon) => (
                  <div key={weapon} className="text-sm p-2 rounded bg-muted/50">
                    {weapon}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-lg">{jetA.flag}</span>
              {jetA.name} Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h5 className="font-medium text-green-600 mb-2">Strengths</h5>
              <div className="space-y-1">
                {jetA.uniqueCapabilities.map((capability) => (
                  <div
                    key={capability}
                    className="text-sm p-2 rounded bg-green-500/10 text-green-700 dark:text-green-300"
                  >
                    {capability}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h5 className="font-medium text-amber-600 mb-2">Weaknesses</h5>
              <div className="space-y-1">
                {jetA.weaknesses.map((weakness) => (
                  <div
                    key={weakness}
                    className="text-sm p-2 rounded bg-amber-500/10 text-amber-700 dark:text-amber-300"
                  >
                    {weakness}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-lg">{jetB.flag}</span>
              {jetB.name} Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h5 className="font-medium text-green-600 mb-2">Strengths</h5>
              <div className="space-y-1">
                {jetB.uniqueCapabilities.map((capability) => (
                  <div
                    key={capability}
                    className="text-sm p-2 rounded bg-green-500/10 text-green-700 dark:text-green-300"
                  >
                    {capability}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h5 className="font-medium text-amber-600 mb-2">Weaknesses</h5>
              <div className="space-y-1">
                {jetB.weaknesses.map((weakness) => (
                  <div
                    key={weakness}
                    className="text-sm p-2 rounded bg-amber-500/10 text-amber-700 dark:text-amber-300"
                  >
                    {weakness}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
