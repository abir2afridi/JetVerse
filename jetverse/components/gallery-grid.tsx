"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ImageLightbox } from "@/components/image-lightbox"
import { ZoomIn, Heart, Download, Share2 } from "lucide-react"

interface GalleryImage {
  id: string
  src: string
  alt: string
  title: string
  description?: string
  category: string
  tags: string[]
  jetName?: string
}

interface GalleryGridProps {
  images: GalleryImage[]
  selectedCategory?: string
}

export function GalleryGrid({ images, selectedCategory }: GalleryGridProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [favorites, setFavorites] = useState<string[]>([])
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const filteredImages = selectedCategory && selectedCategory !== "all"
    ? images.filter(img => img.category === selectedCategory)
    : images

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index)
    setLightboxOpen(true)
  }

  const toggleFavorite = (imageId: string) => {
    setFavorites(prev => 
      prev.includes(imageId) 
        ? prev.filter(id => id !== imageId)
        : [...prev, imageId]
    )
  }

  const lightboxImages = filteredImages.map(img => ({
    src: img.src,
    alt: img.alt,
    title: img.title,
    description: img.description
  }))

  return (
    <>
      <motion.div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {filteredImages.map((image, index) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="group cursor-pointer"
          >
            <Card className="overflow-hidden border-border bg-card hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:border-primary/30">
              <div className="relative aspect-video overflow-hidden">
                <motion.img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  whileHover={{ scale: 1.1 }}
                />
                
                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div className="flex gap-2">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Button
                        size="sm"
                        variant="ghost"
                        className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                        onClick={(e) => {
                          e.stopPropagation()
                          openLightbox(index)
                        }}
                      >
                        <ZoomIn className="h-4 w-4" />
                      </Button>
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Button
                        size="sm"
                        variant="ghost"
                        className={`border-white/30 ${
                          favorites.includes(image.id)
                            ? 'bg-red-500/80 hover:bg-red-500 text-white'
                            : 'bg-white/20 hover:bg-white/30 text-white'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleFavorite(image.id)
                        }}
                      >
                        <Heart className={`h-4 w-4 ${favorites.includes(image.id) ? 'fill-current' : ''}`} />
                      </Button>
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Button
                        size="sm"
                        variant="ghost"
                        className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Category Badge */}
                <div className="absolute top-2 left-2">
                  <Badge variant="secondary" className="bg-black/70 text-white border-white/20">
                    {image.category}
                  </Badge>
                </div>

                {/* Favorite Indicator */}
                {favorites.includes(image.id) && (
                  <motion.div
                    className="absolute top-2 right-2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                  >
                    <Heart className="h-5 w-5 text-red-500 fill-current" />
                  </motion.div>
                )}
              </div>

              <CardContent className="p-4" onClick={() => openLightbox(index)}>
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm line-clamp-2 text-balance">
                    {image.title}
                  </h3>
                  
                  {image.jetName && (
                    <p className="text-xs text-muted-foreground">
                      {image.jetName}
                    </p>
                  )}
                  
                  {image.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2 text-pretty">
                      {image.description}
                    </p>
                  )}
                  
                  <div className="flex flex-wrap gap-1">
                    {image.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {image.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{image.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredImages.length === 0 && (
        <motion.div
          className="text-center py-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-6xl mb-4">📸</div>
          <h3 className="text-xl font-semibold mb-2">No images found</h3>
          <p className="text-muted-foreground">
            {selectedCategory && selectedCategory !== "all"
              ? `No images in the "${selectedCategory}" category`
              : "No images available"}
          </p>
        </motion.div>
      )}

      {/* Lightbox */}
      <ImageLightbox
        images={lightboxImages}
        initialIndex={selectedImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  )
}
