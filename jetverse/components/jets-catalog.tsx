"use client"

import { useMemo, useState } from "react"
import { jetDatabase, type Jet } from "@/lib/jet-database"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Search, Filter, Globe2, Plane, Fuel, Gauge } from "lucide-react"
import { countryFlag } from "@/lib/utils"

export function JetsCatalog() {
  const [q, setQ] = useState("")
  const [type, setType] = useState<string>("All")
  const [country, setCountry] = useState<string>("All")
  const [generation, setGeneration] = useState<string>("All")
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(12)

  const allTypes = useMemo(
    () => ["All", ...Array.from(new Set(jetDatabase.map(j => (j.type ?? "Fighter"))))],
    []
  )
  const allCountries = useMemo(
    () => ["All", ...Array.from(new Set(jetDatabase.map(j => j.country)))],
    []
  )
  const allGenerations = useMemo(
    () => ["All", ...Array.from(new Set(jetDatabase.map(j => j.generation)))],
    []
  )

  const flagFor = (c: string) => {
    if (c === "All") return "🌍"
    const flag = jetDatabase.find(j => j.country === c)?.flag ?? countryFlag(c)
    return flag || "🏳️" // fallback flag if no specific flag found
  }

  const countryCode = (c: string) => {
    const key = (c || "").trim().toLowerCase()
    const map: Record<string, string> = {
      usa: "US",
      "united states": "US",
      "united states of america": "US",
      russia: "RU",
      "russia/ussr": "RU",
      china: "CN",
      france: "FR",
      sweden: "SE",
      europe: "EU",
      uk: "UK",
      "united kingdom": "UK",
      germany: "DE",
      italy: "IT",
      spain: "ES",
      japan: "JP",
      "south korea": "KR",
      switzerland: "CH",
    }
    return map[key] ?? c
  }

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    return jetDatabase.filter(j => {
      const matchesQ = query
        ? (
            j.name.toLowerCase().includes(query) ||
            j.manufacturer.toLowerCase().includes(query) ||
            j.role.toLowerCase().includes(query)
          )
        : true
      const matchesType = type === "All" || (j.type ?? "Fighter") === type
      const matchesCountry = country === "All" || j.country === country
      const matchesGen = generation === "All" || j.generation === generation
      return matchesQ && matchesType && matchesCountry && matchesGen
    })
  }, [q, type, country, generation])

  // Reset to page 1 when filters/search change
  useMemo(() => {
    setPage(1)
  }, [q, type, country, generation])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * pageSize
  const end = start + pageSize
  const paginated = filtered.slice(start, end)

  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <h1 className="text-3xl md:text-4xl font-bold">All Aircraft</h1>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Badge variant="outline">Total: {filtered.length}</Badge>
          <Badge variant="secondary">Dataset: {jetDatabase.length}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3 mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search name, role or manufacturer..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="bg-card border-border">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            {allTypes.map(t => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={country} onValueChange={setCountry}>
          <SelectTrigger className="bg-card border-border">
            <SelectValue placeholder="Country" />
          </SelectTrigger>
          <SelectContent>
            {allCountries.map(c => (
              <SelectItem key={c} value={c}>
                <div className="flex items-center gap-2">
                  <span className="text-base flag-emoji" aria-hidden title={c}>{flagFor(c)}</span>
                  <span>{c}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={generation} onValueChange={setGeneration}>
          <SelectTrigger className="bg-card border-border">
            <SelectValue placeholder="Generation" />
          </SelectTrigger>
          <SelectContent>
            {allGenerations.map(g => (
              <SelectItem key={g} value={g}>{g}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={String(pageSize)} onValueChange={(v) => setPageSize(Number(v))}>
          <SelectTrigger className="bg-card border-border">
            <SelectValue placeholder="Per page" />
          </SelectTrigger>
          <SelectContent>
            {[6, 9, 12, 18, 24, 36].map((n) => (
              <SelectItem key={n} value={String(n)}>{n} / page</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginated.map((jet) => (
          <Card key={jet.id} className="group hover:shadow-lg transition-all duration-300 border-border bg-card overflow-hidden">
            <div className="relative">
              {(() => {
                const fallback = `https://source.unsplash.com/800x400/?${encodeURIComponent(jet.name + " fighter jet")}`
                const imageUrl = jet.image || fallback
                return (
                  <img
                    src={imageUrl}
                    alt={jet.name}
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const img = e.currentTarget as HTMLImageElement
                      if (img.src.endsWith("placeholder.jpg")) return
                      img.src = "/placeholder.jpg"
                    }}
                  />
                )
              })()}
              <div className="absolute top-3 left-3 flex gap-2">
                <Badge variant="secondary" className="bg-background/90 backdrop-blur">{jet.generation}</Badge>
                {jet.stealth && <Badge variant="outline">Stealth</Badge>}
              </div>
              <div className="absolute top-3 right-3">
                <Badge variant={jet.status === "Active" ? "default" : "secondary"}>{jet.status}</Badge>
              </div>
              {/* Image source link */}
              <div className="absolute bottom-2 right-2">
                {(() => {
                  const fallback = `https://source.unsplash.com/800x400/?${encodeURIComponent(jet.name + " fighter jet")}`
                  const imageUrl = jet.image || fallback
                  return (
                    <a
                      href={imageUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] px-1.5 py-0.5 rounded bg-background/70 backdrop-blur border border-border hover:bg-background/90"
                    >
                      Image source
                    </a>
                  )
                })()}
              </div>
            </div>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-heading text-balance">{jet.name}</CardTitle>
                <span className="text-2xl flag-emoji" title={jet.country}>{jet.flag}</span>
              </div>
              <div className="text-sm text-muted-foreground flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1"><Plane className="h-4 w-4" /> {jet.role}</span>
                <span className="opacity-60">•</span>
                <span className="inline-flex items-center gap-1">
                  <span className="flag-emoji" title={jet.country}>{jet.flag || flagFor(jet.country)}</span>
                  {countryCode(jet.country)}
                </span>
                <span className="opacity-60">•</span>
                <span className="inline-flex items-center gap-1"><Globe2 className="h-4 w-4" /> {jet.manufacturer}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground line-clamp-3">{jet.description}</p>
              <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                <div className="inline-flex items-center gap-1"><Gauge className="h-3 w-3" /> {jet.topSpeed}</div>
                <div className="inline-flex items-center gap-1"><Fuel className="h-3 w-3" /> {jet.range}</div>
                <div className="inline-flex items-center gap-1">Ceil: {jet.serviceceiling}</div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex flex-wrap gap-1">
                  <Badge variant="outline" className="text-xs inline-flex items-center gap-1">
                    <span className="flag-emoji" title={jet.country}>{jet.flag || flagFor(jet.country)}</span>
                    <span>{jet.country}</span>
                  </Badge>
                  <Badge variant="outline" className="text-xs">{jet.type ?? "Fighter"}</Badge>
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/jets/${jet.id}`}>Details</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between mt-8">
        <div className="text-sm text-muted-foreground">Page {currentPage} of {totalPages}</div>
        <div className="flex gap-2">
          <Button variant="outline" disabled={currentPage <= 1} onClick={() => setPage(1)}>First</Button>
          <Button variant="outline" disabled={currentPage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</Button>
          <Button variant="outline" disabled={currentPage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Next</Button>
          <Button variant="outline" disabled={currentPage >= totalPages} onClick={() => setPage(totalPages)}>Last</Button>
        </div>
      </div>

      {filtered.length === 0 && (
        <Card className="mt-8 border-border bg-card">
          <CardContent className="py-10 text-center">
            <div className="text-6xl mb-2">🛩️</div>
            <p className="text-muted-foreground">No aircraft match your filters.</p>
            <div className="mt-4 flex gap-2 justify-center">
              <Button onClick={() => setQ("")}>Clear Search</Button>
              <Button variant="outline" onClick={() => { setType("All"); setCountry("All"); setGeneration("All"); }}>Reset Filters</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </section>
  )
}

