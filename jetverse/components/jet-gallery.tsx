"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, ChevronLeft, ChevronRight, Download, Share2 } from "lucide-react"

interface JetGalleryProps {
  jetName: string
}

export function JetGallery({ jetName }: JetGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  // Mock gallery data - in a real app, this would come from a database
  const galleryImages = [
    {
      id: 1,
      src: "/fighter-jet-cockpit.jpg",
      alt: `${jetName} cockpit view`,
      category: "Cockpit",
      title: "Advanced Cockpit Systems",
    },
    {
      id: 2,
      src: "/fighter-jet-in-flight.png",
      alt: `${jetName} in flight`,
      category: "Action",
      title: "High-Speed Flight",
    },
    {
      id: 3,
      src: "/fighter-jet-formation.jpg",
      alt: `${jetName} formation flying`,
      category: "Formation",
      title: "Formation Flying",
    },
    {
      id: 4,
      src: "/fighter-jet-ground.jpg",
      alt: `${jetName} on ground`,
      category: "Ground",
      title: "Ground Operations",
    },
    {
      id: 5,
      src: "/fighter-jet-weapons.jpg",
      alt: `${jetName} weapons systems`,
      category: "Weapons",
      title: "Weapons Configuration",
    },
    {
      id: 6,
      src: "/fighter-jet-maintenance.jpg",
      alt: `${jetName} maintenance`,
      category: "Maintenance",
      title: "Maintenance Operations",
    },
  ]

  const categories = ["All", ...new Set(galleryImages.map((img) => img.category))]
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredImages = galleryImages.filter((img) => activeCategory === "All" || img.category === activeCategory)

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
    <div className="space-y-6">
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredImages.map((image, index) => (
          <Card
            key={image.id}
            className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border bg-card overflow-hidden"
            onClick={() => openLightbox(index)}
          >
            <div className="relative overflow-hidden">
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2">
                <Badge variant="secondary" className="bg-background/90 backdrop-blur text-xs">
                  {image.category}
                </Badge>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
            <CardContent className="p-3">
              <h4 className="font-medium text-sm text-balance">{image.title}</h4>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white"
              onClick={closeLightbox}
            >
              <X className="h-4 w-4" />
            </Button>

            {/* Navigation Buttons */}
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
            <img
              src={filteredImages[selectedImage].src || "/placeholder.svg"}
              alt={filteredImages[selectedImage].alt}
              className="max-w-full max-h-full object-contain"
            />

            {/* Image Info */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur rounded-lg p-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-white font-medium">{filteredImages[selectedImage].title}</h3>
                  <p className="text-white/70 text-sm">{filteredImages[selectedImage].category}</p>
                </div>
                <div className="flex gap-2">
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
