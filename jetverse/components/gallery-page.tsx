"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Grid, List, Download, Share2, Heart, X, ChevronLeft, ChevronRight } from "lucide-react"

interface GalleryImage {
  id: number
  src: string
  alt: string
  title: string
  category: string
  country: string
  era: string
  tags: string[]
  description: string
  photographer?: string
  date?: string
}

export function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedCountry, setSelectedCountry] = useState("All")
  const [selectedEra, setSelectedEra] = useState("All")
  const [viewMode, setViewMode] = useState<"grid" | "masonry">("masonry")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [favorites, setFavorites] = useState<number[]>([])

  // Mock gallery data
  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: "/f-22-raptor-stealth-fighter-jet.jpg",
      alt: "F-22 Raptor in flight",
      title: "F-22 Raptor Stealth Fighter",
      category: "Action",
      country: "USA",
      era: "Modern",
      tags: ["stealth", "air-superiority", "5th-generation"],
      description: "The F-22 Raptor demonstrates its stealth capabilities during a training mission.",
      photographer: "US Air Force",
      date: "2023",
    },
    {
      id: 2,
      src: "/su-57-felon-russian-stealth-fighter.jpg",
      alt: "Su-57 Felon",
      title: "Su-57 Felon Advanced Fighter",
      category: "Action",
      country: "Russia",
      era: "Modern",
      tags: ["stealth", "multirole", "5th-generation"],
      description: "Russia's Su-57 Felon showcasing its advanced aerodynamic design.",
      photographer: "Russian Air Force",
      date: "2022",
    },
    {
      id: 3,
      src: "/f-35-lightning-ii-multirole-stealth-fighter.jpg",
      alt: "F-35 Lightning II",
      title: "F-35 Lightning II Formation",
      category: "Formation",
      country: "USA",
      era: "Modern",
      tags: ["stealth", "multirole", "vtol"],
      description: "F-35 Lightning II aircraft flying in formation during joint exercises.",
      photographer: "Lockheed Martin",
      date: "2023",
    },
    {
      id: 4,
      src: "/fighter-jet-cockpit.jpg",
      alt: "Modern fighter jet cockpit",
      title: "Advanced Cockpit Systems",
      category: "Cockpit",
      country: "USA",
      era: "Modern",
      tags: ["avionics", "technology", "pilot"],
      description: "State-of-the-art cockpit featuring advanced avionics and displays.",
      photographer: "Defense Contractor",
      date: "2023",
    },
    {
      id: 5,
      src: "/fighter-jets-flying-in-formation-against-dramatic-.jpg",
      alt: "Fighter jets in formation",
      title: "Dramatic Formation Flight",
      category: "Formation",
      country: "International",
      era: "Modern",
      tags: ["formation", "dramatic", "sunset"],
      description: "Multiple fighter jets flying in perfect formation against a dramatic sky.",
      photographer: "Military Photography",
      date: "2023",
    },
    {
      id: 6,
      src: "/fighter-jet-ground.jpg",
      alt: "Fighter jet on ground",
      title: "Ground Operations",
      category: "Ground",
      country: "USA",
      era: "Modern",
      tags: ["maintenance", "ground-crew", "operations"],
      description: "Fighter jet undergoing pre-flight preparations on the tarmac.",
      photographer: "Base Operations",
      date: "2023",
    },
    {
      id: 7,
      src: "/fighter-jet-weapons.jpg",
      alt: "Fighter jet weapons systems",
      title: "Weapons Configuration",
      category: "Weapons",
      country: "USA",
      era: "Modern",
      tags: ["weapons", "missiles", "armament"],
      description: "Detailed view of advanced weapons systems and missile configurations.",
      photographer: "Defense Systems",
      date: "2023",
    },
    {
      id: 8,
      src: "/fighter-jet-maintenance.jpg",
      alt: "Fighter jet maintenance",
      title: "Maintenance Operations",
      category: "Maintenance",
      country: "USA",
      era: "Modern",
      tags: ["maintenance", "technician", "hangar"],
      description: "Skilled technicians performing detailed maintenance on advanced fighter aircraft.",
      photographer: "Maintenance Crew",
      date: "2023",
    },
  ]

  const categories = ["All", ...new Set(galleryImages.map((img) => img.category))]
  const countries = ["All", ...new Set(galleryImages.map((img) => img.country))]
  const eras = ["All", ...new Set(galleryImages.map((img) => img.era))]

  const filteredImages = galleryImages.filter((image) => {
    const matchesSearch = searchQuery
      ? image.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        image.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        image.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true

    const matchesCategory = selectedCategory === "All" || image.category === selectedCategory
    const matchesCountry = selectedCountry === "All" || image.country === selectedCountry
    const matchesEra = selectedEra === "All" || image.era === selectedEra

    return matchesSearch && matchesCategory && matchesCountry && matchesEra
  })

  const toggleFavorite = (imageId: number) => {
    setFavorites((prev) => (prev.includes(imageId) ? prev.filter((id) => id !== imageId) : [...prev, imageId]))
  }

  const openLightbox = (index: number) => {
    setSelectedImage(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Fighter Jet Gallery</h1>
        <p className="text-lg text-muted-foreground text-pretty">
          High-resolution images and wallpapers showcasing the world's most advanced fighter aircraft
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search images, tags, or descriptions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-32 bg-card border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger className="w-32 bg-card border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedEra} onValueChange={setSelectedEra}>
              <SelectTrigger className="w-32 bg-card border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {eras.map((era) => (
                  <SelectItem key={era} value={era}>
                    {era}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* View Mode */}
          <div className="flex gap-2">
            <Button
              variant={viewMode === "masonry" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("masonry")}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button variant={viewMode === "grid" ? "default" : "outline"} size="sm" onClick={() => setViewMode("grid")}>
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <span>Showing {filteredImages.length} images</span>
          {(searchQuery || selectedCategory !== "All" || selectedCountry !== "All" || selectedEra !== "All") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("All")
                setSelectedCountry("All")
                setSelectedEra("All")
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredImages.length === 0 ? (
        <Card className="border-border bg-card">
          <CardContent className="text-center py-12">
            <div className="text-6xl mb-4">📸</div>
            <h3 className="text-xl font-semibold mb-2">No images found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      ) : (
        <div
          className={
            viewMode === "masonry"
              ? "columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          }
        >
          {filteredImages.map((image, index) => (
            <Card
              key={image.id}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border bg-card overflow-hidden break-inside-avoid"
              onClick={() => openLightbox(index)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2">
                  <Badge variant="secondary" className="bg-background/90 backdrop-blur text-xs">
                    {image.category}
                  </Badge>
                </div>
                <div className="absolute top-2 right-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-background/90 backdrop-blur hover:bg-background"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleFavorite(image.id)
                    }}
                  >
                    <Heart className={`h-4 w-4 ${favorites.includes(image.id) ? "fill-red-500 text-red-500" : ""}`} />
                  </Button>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <CardContent className="p-3">
                <h4 className="font-medium text-sm text-balance mb-1">{image.title}</h4>
                <p className="text-xs text-muted-foreground mb-2">{image.country}</p>
                <div className="flex flex-wrap gap-1">
                  {image.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <div className="relative max-w-6xl max-h-full w-full">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white"
              onClick={closeLightbox}
            >
              <X className="h-4 w-4" />
            </Button>

            {/* Navigation */}
            <Button
              variant="ghost"
              size="sm"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white"
              onClick={prevImage}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white"
              onClick={nextImage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>

            {/* Image */}
            <div className="flex items-center justify-center h-full">
              <img
                src={filteredImages[selectedImage].src || "/placeholder.svg"}
                alt={filteredImages[selectedImage].alt}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <div className="flex justify-between items-end">
                <div className="space-y-2">
                  <h3 className="text-white text-xl font-semibold">{filteredImages[selectedImage].title}</h3>
                  <p className="text-white/80 text-sm">{filteredImages[selectedImage].description}</p>
                  <div className="flex items-center gap-4 text-white/60 text-xs">
                    <span>{filteredImages[selectedImage].photographer}</span>
                    <span>{filteredImages[selectedImage].date}</span>
                    <span>{filteredImages[selectedImage].country}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {filteredImages[selectedImage].tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs bg-white/20 text-white">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                    onClick={() => toggleFavorite(filteredImages[selectedImage].id)}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        favorites.includes(filteredImages[selectedImage].id) ? "fill-red-500 text-red-500" : ""
                      }`}
                    />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
