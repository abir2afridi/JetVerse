"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { jetDatabase } from "@/lib/jet-database"
import { countryFlag } from "@/lib/utils"

interface FilterSidebarProps {
  filters: {
    countries: string[]
    generations: string[]
    roles: string[]
    status: string[]
    manufacturers: string[]
    speedRange: [number, number]
    yearRange: [number, number]
  }
  onFiltersChange: (filters: any) => void
}

export function FilterSidebar({ filters, onFiltersChange }: FilterSidebarProps) {
  // Extract unique values from the database
  const uniqueCountries = [...new Set(jetDatabase.map((jet) => jet.country))].sort()
  const uniqueGenerations = [...new Set(jetDatabase.map((jet) => jet.generation))].sort()
  const uniqueRoles = [...new Set(jetDatabase.map((jet) => jet.role))].sort()
  const uniqueStatus = [...new Set(jetDatabase.map((jet) => jet.status))].sort()
  const uniqueManufacturers = [...new Set(jetDatabase.map((jet) => jet.manufacturer))].sort()

  // Helper to get a flag for a given country or abbreviation
  const flagFor = (country: string) => {
    return jetDatabase.find((j) => j.country === country)?.flag ?? countryFlag(country)
  }

  const handleArrayFilterChange = (filterKey: string, value: string, checked: boolean) => {
    const currentArray = filters[filterKey as keyof typeof filters] as string[]
    const newArray = checked ? [...currentArray, value] : currentArray.filter((item) => item !== value)

    onFiltersChange({
      ...filters,
      [filterKey]: newArray,
    })
  }

  const handleRangeFilterChange = (filterKey: string, value: number[]) => {
    onFiltersChange({
      ...filters,
      [filterKey]: value,
    })
  }

  return (
    <div className="space-y-6">
      {/* Countries */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Country</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {uniqueCountries.map((country) => (
            <div key={country} className="flex items-center space-x-2">
              <Checkbox
                id={`country-${country}`}
                checked={filters.countries.includes(country)}
                onCheckedChange={(checked) => handleArrayFilterChange("countries", country, checked as boolean)}
              />
              <label
                htmlFor={`country-${country}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2"
              >
                <span className="text-base" aria-hidden title={country}>{flagFor(country)}</span>
                <span>{country}</span>
              </label>
              <Badge variant="outline" className="ml-auto text-xs">
                {jetDatabase.filter((jet) => jet.country === country).length}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Generation */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Generation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {uniqueGenerations.map((generation) => (
            <div key={generation} className="flex items-center space-x-2">
              <Checkbox
                id={`generation-${generation}`}
                checked={filters.generations.includes(generation)}
                onCheckedChange={(checked) => handleArrayFilterChange("generations", generation, checked as boolean)}
              />
              <label
                htmlFor={`generation-${generation}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {generation}
              </label>
              <Badge variant="outline" className="ml-auto text-xs">
                {jetDatabase.filter((jet) => jet.generation === generation).length}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Role */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Role</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {uniqueRoles.map((role) => (
            <div key={role} className="flex items-center space-x-2">
              <Checkbox
                id={`role-${role}`}
                checked={filters.roles.includes(role)}
                onCheckedChange={(checked) => handleArrayFilterChange("roles", role, checked as boolean)}
              />
              <label
                htmlFor={`role-${role}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {role}
              </label>
              <Badge variant="outline" className="ml-auto text-xs">
                {jetDatabase.filter((jet) => jet.role === role).length}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Status */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {uniqueStatus.map((status) => (
            <div key={status} className="flex items-center space-x-2">
              <Checkbox
                id={`status-${status}`}
                checked={filters.status.includes(status)}
                onCheckedChange={(checked) => handleArrayFilterChange("status", status, checked as boolean)}
              />
              <label
                htmlFor={`status-${status}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {status}
              </label>
              <Badge variant="outline" className="ml-auto text-xs">
                {jetDatabase.filter((jet) => jet.status === status).length}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Top Speed Range */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Top Speed (Mach)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            value={filters.speedRange}
            onValueChange={(value) => handleRangeFilterChange("speedRange", value)}
            max={4}
            min={0}
            step={0.1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Mach {filters.speedRange[0]}</span>
            <span>Mach {filters.speedRange[1]}</span>
          </div>
        </CardContent>
      </Card>

      {/* Year Range */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">First Flight Year</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            value={filters.yearRange}
            onValueChange={(value) => handleRangeFilterChange("yearRange", value)}
            max={2024}
            min={1940}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{filters.yearRange[0]}</span>
            <span>{filters.yearRange[1]}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
