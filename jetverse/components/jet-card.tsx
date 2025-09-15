"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Zap, Calendar, Factory, Target, Plus } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import Link from "next/link"
import type { Jet } from "@/lib/jet-database"

interface JetCardProps {
  jet: Jet
  viewMode: "grid" | "list"
  onAddToCompare?: (jet: Jet) => void
  isInComparison?: boolean
}

function getStatusBadgeVariant(status: string) {
  switch (status) {
    case "Active":
      return "default" // Green
    case "Retired":
      return "secondary" // Gray
    case "Cancelled":
      return "destructive" // Orange/Red
    default:
      return "secondary"
  }
}

export function JetCard({ jet, viewMode, onAddToCompare, isInComparison }: JetCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  if (viewMode === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -4, scale: 1.01 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <Card className="group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border-border bg-card hover:border-primary/30 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-48 h-32 md:h-auto relative overflow-hidden rounded-l-lg">
            <motion.img
              src={jet.image || "/placeholder.svg?height=128&width=192&query=fighter jet"}
              alt={jet.name}
              className="w-full h-full object-cover transition-transform duration-500"
              animate={{ scale: isHovered ? 1.1 : 1 }}
              onLoad={() => setImageLoaded(true)}
              style={{ opacity: imageLoaded ? 1 : 0 }}
            />
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            <motion.div 
              className="absolute top-2 left-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Badge variant="secondary" className="bg-background/90 backdrop-blur text-xs">
                {jet.generation}
              </Badge>
            </motion.div>
          </div>
          <div className="flex-1 p-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <h3 className="font-heading text-lg font-semibold text-balance">{jet.name}</h3>
                <span className="text-lg">{jet.flag}</span>
              </div>
              <Badge variant={getStatusBadgeVariant(jet.status)} className="w-fit">
                {jet.status}
              </Badge>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Target className="h-3 w-3" />
                <span>{jet.role}</span>
              </div>
              <div className="flex items-center gap-1">
                <Zap className="h-3 w-3" />
                <span>{jet.topSpeed}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>{jet.firstFlight}</span>
              </div>
              <div className="flex items-center gap-1">
                <Factory className="h-3 w-3" />
                <span>{jet.manufacturer}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button asChild size="sm">
                  <Link href={`/jets/${jet.id}`}>
                    View Details
                    <motion.div
                      animate={{ x: isHovered ? 4 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </motion.div>
                  </Link>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant={isInComparison ? "default" : "outline"} 
                  size="sm" 
                  className="bg-transparent relative overflow-hidden group"
                  onClick={() => onAddToCompare?.(jet)}
                >
                  <motion.div
                    animate={{ rotate: isInComparison ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Plus className="h-3 w-3 mr-1" />
                  </motion.div>
                  {isInComparison ? "Added" : "Compare"}
                  <motion.div
                    className="absolute inset-0 bg-primary/20"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="h-full"
    >
      <Card className="group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border-border bg-card hover:border-primary/30 overflow-hidden h-full flex flex-col">
      <div className="relative overflow-hidden rounded-t-lg">
        <motion.img
          src={jet.image || "/placeholder.svg?height=200&width=300&query=fighter jet"}
          alt={jet.name}
          className="w-full h-48 object-cover transition-transform duration-500"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          onLoad={() => setImageLoaded(true)}
          style={{ opacity: imageLoaded ? 1 : 0 }}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}
        <motion.div 
          className="absolute top-3 left-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Badge variant="secondary" className="bg-background/90 backdrop-blur">
            {jet.generation}
          </Badge>
        </motion.div>
        <motion.div 
          className="absolute top-3 right-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Badge variant={getStatusBadgeVariant(jet.status)}>{jet.status}</Badge>
        </motion.div>
        
        {/* Hover overlay with info */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent flex items-end p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-white"
          >
            <p className="text-sm font-medium">{jet.role}</p>
            <p className="text-xs opacity-90">{jet.manufacturer}</p>
          </motion.div>
        </motion.div>
      </div>

      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between">
          <CardTitle className="font-heading text-lg text-balance">{jet.name}</CardTitle>
          <span className="text-xl">{jet.flag}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Target className="h-3 w-3" />
            <span>{jet.role}</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap className="h-3 w-3" />
            <span>{jet.topSpeed}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{jet.firstFlight}</span>
          </div>
          <div className="flex items-center gap-1">
            <Factory className="h-3 w-3" />
            <span className="truncate">{jet.manufacturer}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 flex-1 flex flex-col">
        <p className="text-sm text-muted-foreground text-pretty line-clamp-2 leading-relaxed">{jet.description}</p>

        <div className="flex gap-2 pt-2 mt-auto">
          <motion.div className="flex-1" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button asChild size="sm" className="w-full">
              <Link href={`/jets/${jet.id}`}>
                Details
                <motion.div
                  animate={{ x: isHovered ? 4 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowRight className="h-3 w-3 ml-1" />
                </motion.div>
              </Link>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              variant={isInComparison ? "default" : "outline"} 
              size="sm" 
              className="bg-transparent relative overflow-hidden group"
              onClick={() => onAddToCompare?.(jet)}
            >
              <motion.div
                animate={{ rotate: isInComparison ? 45 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <Plus className="h-3 w-3" />
              </motion.div>
              <motion.div
                className="absolute inset-0 bg-primary/20"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
            </Button>
          </motion.div>
        </div>
      </CardContent>
      </Card>
    </motion.div>
  )
}
