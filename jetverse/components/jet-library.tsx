"use client"

import { useState, useMemo } from "react"
import { JetCard } from "@/components/jet-card"
import { FilterSidebar } from "@/components/filter-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Grid, List } from "lucide-react"
import { jetDatabase } from "@/lib/jet-database"

export function JetLibrary() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("name")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    countries: [] as string[],
    generations: [] as string[],
    roles: [] as string[],
    status: [] as string[],
    manufacturers: [] as string[],
    speedRange: [0, 4] as [number, number],
    yearRange: [1940, 2024] as [number, number],
  })

  const filteredAndSortedJets = useMemo(() => {
    const filtered = jetDatabase.filter((jet) => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch =
          jet.name.toLowerCase().includes(query) ||
          jet.country.toLowerCase().includes(query) ||
          jet.role.toLowerCase().includes(query) ||
          jet.manufacturer.toLowerCase().includes(query) ||
          jet.engine.toLowerCase().includes(query)
        if (!matchesSearch) return false
      }

      // Country filter
      if (filters.countries.length > 0 && !filters.countries.includes(jet.country)) return false

      // Generation filter
      if (filters.generations.length > 0 && !filters.generations.includes(jet.generation)) return false

      // Role filter
      if (filters.roles.length > 0 && !filters.roles.includes(jet.role)) return false

      // Status filter
      if (filters.status.length > 0 && !filters.status.includes(jet.status)) return false

      // Manufacturer filter
      if (filters.manufacturers.length > 0 && !filters.manufacturers.includes(jet.manufacturer)) return false

      // Speed range filter
      const speedMach = Number.parseFloat(jet.topSpeed.replace("Mach ", ""))
      if (speedMach < filters.speedRange[0] || speedMach > filters.speedRange[1]) return false

      // Year range filter
      if (jet.firstFlight < filters.yearRange[0] || jet.firstFlight > filters.yearRange[1]) return false

      return true
    })

    // Sort the filtered results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "speed":
          return Number.parseFloat(b.topSpeed.replace("Mach ", "")) - Number.parseFloat(a.topSpeed.replace("Mach ", ""))
        case "year":
          return b.firstFlight - a.firstFlight
        case "country":
          return a.country.localeCompare(b.country)
        default:
          return 0
      }
    })

    return filtered
  }, [searchQuery, sortBy, filters])

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Fighter Jet Library</h1>
        <p className="text-lg text-muted-foreground text-pretty">
          Explore our comprehensive database of {jetDatabase.length} fighter jets from around the world
        </p>
      </div>

      {/* Search and Controls */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, country, role, manufacturer, or engine..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border"
            />
          </div>

          {/* Sort Dropdown */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full lg:w-48 bg-card border-border">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="speed">Top Speed</SelectItem>
              <SelectItem value="year">Year (Newest)</SelectItem>
              <SelectItem value="country">Country</SelectItem>
            </SelectContent>
          </Select>

          {/* View Mode and Filter Toggle */}
          <div className="flex gap-2">
            <Button variant={viewMode === "grid" ? "default" : "outline"} size="sm" onClick={() => setViewMode("grid")}>
              <Grid className="h-4 w-4" />
            </Button>
            <Button variant={viewMode === "list" ? "default" : "outline"} size="sm" onClick={() => setViewMode("list")}>
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={showFilters ? "default" : "outline"}
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <span>
            Showing {filteredAndSortedJets.length} of {jetDatabase.length} fighter jets
          </span>
          {(searchQuery || Object.values(filters).some((f) => (Array.isArray(f) ? f.length > 0 : false))) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery("")
                setFilters({
                  countries: [],
                  generations: [],
                  roles: [],
                  status: [],
                  manufacturers: [],
                  speedRange: [0, 4],
                  yearRange: [1940, 2024],
                })
              }}
            >
              Clear all filters
            </Button>
          )}
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <div className={`${showFilters ? "block" : "hidden"} lg:block w-full lg:w-80 shrink-0`}>
          <FilterSidebar filters={filters} onFiltersChange={setFilters} />
        </div>

        {/* Jet Grid/List */}
        <div className="flex-1">
          {filteredAndSortedJets.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">✈️</div>
              <h3 className="text-xl font-semibold mb-2">No jets found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
              {filteredAndSortedJets.map((jet) => (
                <JetCard key={jet.id} jet={jet} viewMode={viewMode} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
