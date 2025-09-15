"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight, Download, Share2, ZoomIn, ZoomOut } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ImageLightboxProps {
  images: Array<{
    src: string
    alt: string
    title?: string
    description?: string
  }>
  initialIndex: number
  isOpen: boolean
  onClose: () => void
}

export function ImageLightbox({ images, initialIndex, isOpen, onClose }: ImageLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [isZoomed, setIsZoomed] = useState(false)

  useEffect(() => {
    setCurrentIndex(initialIndex)
  }, [initialIndex])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return
      
      switch (e.key) {
        case 'Escape':
          onClose()
          break
        case 'ArrowLeft':
          previousImage()
          break
        case 'ArrowRight':
          nextImage()
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, currentIndex])

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
    setIsZoomed(false)
  }

  const previousImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
    setIsZoomed(false)
  }

  const currentImage = images[currentIndex]

  if (!isOpen || !currentImage) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Close Button */}
        <motion.div
          className="absolute top-4 right-4 z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="bg-black/50 hover:bg-black/70 text-white border-white/20"
          >
            <X className="h-4 w-4" />
          </Button>
        </motion.div>

        {/* Navigation Controls */}
        {images.length > 1 && (
          <>
            <motion.div
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  previousImage()
                }}
                className="bg-black/50 hover:bg-black/70 text-white border-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </motion.div>

            <motion.div
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  nextImage()
                }}
                className="bg-black/50 hover:bg-black/70 text-white border-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </>
        )}

        {/* Action Controls */}
        <motion.div
          className="absolute top-4 left-4 z-10 flex gap-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              setIsZoomed(!isZoomed)
            }}
            className="bg-black/50 hover:bg-black/70 text-white border-white/20"
          >
            {isZoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => e.stopPropagation()}
            className="bg-black/50 hover:bg-black/70 text-white border-white/20"
          >
            <Share2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => e.stopPropagation()}
            className="bg-black/50 hover:bg-black/70 text-white border-white/20"
          >
            <Download className="h-4 w-4" />
          </Button>
        </motion.div>

        {/* Image Container */}
        <motion.div
          className="relative max-w-[90vw] max-h-[90vh] flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          <motion.img
            key={currentIndex}
            src={currentImage.src}
            alt={currentImage.alt}
            className={`max-w-full max-h-full object-contain rounded-lg shadow-2xl transition-transform duration-300 ${
              isZoomed ? 'scale-150 cursor-grab' : 'cursor-zoom-in'
            }`}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsZoomed(!isZoomed)}
            draggable={false}
          />
        </motion.div>

        {/* Image Info */}
        <motion.div
          className="absolute bottom-4 left-4 right-4 z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-lg">
                {currentImage.title || currentImage.alt}
              </h3>
              <span className="text-sm text-white/70">
                {currentIndex + 1} / {images.length}
              </span>
            </div>
            {currentImage.description && (
              <p className="text-sm text-white/80 leading-relaxed">
                {currentImage.description}
              </p>
            )}
          </div>
        </motion.div>

        {/* Thumbnail Strip */}
        {images.length > 1 && (
          <motion.div
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex gap-2 bg-black/50 backdrop-blur-sm rounded-lg p-2">
              {images.map((image, index) => (
                <motion.button
                  key={index}
                  className={`w-12 h-12 rounded overflow-hidden border-2 transition-all ${
                    index === currentIndex
                      ? 'border-white scale-110'
                      : 'border-white/30 hover:border-white/60'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setCurrentIndex(index)
                    setIsZoomed(false)
                  }}
                  whileHover={{ scale: index === currentIndex ? 1.1 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
