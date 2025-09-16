"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Play, ArrowRight, ChevronDown } from "lucide-react"
import Link from "next/link"
import { useTheme } from "next-themes"

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isVisible, setIsVisible] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme } = useTheme()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  useEffect(() => {
    setIsVisible(true)
    setMounted(true)
  }, [])

  const isLight = mounted && resolvedTheme === "light"
  const heroImageSrc = isLight
    ? "/windmills-moewalls-com.mp4" // brighter image for light mode
    : "/fighter-jets-flying-in-formation-against-dramatic-.jpg" // dramatic sky for dark mode

  return (
    <motion.section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ y, opacity }}
    >
      {/* Background Image with Overlay */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0 }}
      >
        {isLight ? (
          <motion.video
            className="w-full h-full object-cover object-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/windmills-moewalls-com.mp4" type="video/mp4" />
          </motion.video>
        ) : (
          <motion.img
            src={heroImageSrc}
            alt="Fighter jets in formation"
            className="w-full h-full object-cover object-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
          />
        )}
        {!isLight && (
          <motion.div 
            className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background/90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
        )}
        {/* Animated particles (disabled in light mode) */}
        {mounted && !isLight && (
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-accent/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [-20, -100],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        )}
        {/* Thunder/Lightning overlay (disabled in light mode) */}
        {mounted && !isLight && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Flash layer 1 */}
          <motion.div
            className="absolute inset-0 bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 0.75, 0] }}
            transition={{ duration: 0.25, repeat: Infinity, repeatDelay: 4 + Math.random() * 3, ease: "easeOut" }}
            style={{ mixBlendMode: "overlay" }}
          />
          {/* Flash layer 2 (staggered) */}
          <motion.div
            className="absolute inset-0 bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: 0.18, repeat: Infinity, repeatDelay: 6 + Math.random() * 4, ease: "easeOut", delay: 0.08 }}
            style={{ mixBlendMode: "overlay" }}
          />
          {/* Lightning bolts */}
          {[
            { left: "15%", top: "10%", scale: 1 },
            { left: "70%", top: "5%", scale: 0.9 },
            { left: "55%", top: "20%", scale: 0.8 },
          ].map((bolt, idx) => (
            <motion.svg
              key={idx}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 128"
              className="absolute drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]"
              style={{ left: bolt.left, top: bolt.top, transform: `scale(${bolt.scale})` as any }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.28, repeat: Infinity, repeatDelay: 4 + Math.random() * 5, ease: "easeOut", delay: idx * 0.05 }}
            >
              <defs>
                <linearGradient id={`lg-${"bolt" + idx}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#9bd0ff" />
                </linearGradient>
              </defs>
              {/* Zig-zag bolt path */}
              <polyline
                points="32,0 24,28 36,28 20,64 36,64 16,112 40,72 28,72 44,36 30,36 40,0"
                fill="none"
                stroke={`url(#lg-${"bolt" + idx})`}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#glow)"
              />
              <filter id="glow">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </motion.svg>
          ))}
        </div>
        )}
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div 
          className="max-w-4xl mx-auto space-y-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Main Heading */}
          <div className="space-y-4">
            <motion.h1 
              className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-balance"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <motion.span 
                className="text-foreground inline-block"
                animate={{ 
                  textShadow: [
                    "0 0 0px rgba(79, 145, 210, 0)",
                    "0 0 20px rgba(79, 145, 210, 0.5)",
                    "0 0 0px rgba(79, 145, 210, 0)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                JetVerse
              </motion.span>
            </motion.h1>
            <motion.p 
              className="font-heading text-xl md:text-2xl text-primary font-medium text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              Explore the Evolution of Air Dominance
            </motion.p>
            <motion.p 
              className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              Comprehensive fighter jet encyclopedia with technical specifications, operational history, and advanced
              comparison tools
            </motion.p>
          </div>

          {/* Search Bar */}
          <motion.div 
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <motion.div 
              className="relative group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="absolute left-4 top-1/2 transform -translate-y-1/2"
                animate={{ x: [0, 2, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Search className="h-5 w-5 text-muted-foreground" />
              </motion.div>
              <Input
                placeholder="Search by name, country, year, role, or engine..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-32 py-4 text-lg bg-card/90 backdrop-blur border-border rounded-lg group-hover:border-primary/50 focus:border-primary transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/10"
              />
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 rounded-md font-heading"
                  onClick={() => console.log("Search:", searchQuery)}
                >
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" asChild className="min-w-48 font-heading relative overflow-hidden group">
                <Link href="/jets">
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ArrowRight className="h-4 w-4 mr-2" />
                  </motion.div>
                  Browse All Jets
                  <motion.div
                    className="absolute inset-0 bg-primary/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                variant="outline"
                asChild
                className="min-w-48 bg-transparent font-heading relative overflow-hidden group"
              >
                <Link href="/compare">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Play className="h-4 w-4 mr-2" />
                  </motion.div>
                  Compare Jets
                  <motion.div
                    className="absolute inset-0 bg-primary/10"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Quick Filter Tags */}
          <motion.div 
            className="flex flex-wrap gap-2 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            {["5th Generation", "Stealth", "Multirole", "Interceptor", "Active Service"].map((tag, index) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 1.7 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="secondary"
                  size="sm"
                  className="rounded-full relative overflow-hidden group"
                >
                  {tag}
                  <motion.div
                    className="absolute inset-0 bg-primary/20"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 2 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="cursor-pointer group"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center group-hover:border-primary transition-colors">
            <motion.div 
              className="w-1 h-3 bg-muted-foreground rounded-full mt-2 group-hover:bg-primary transition-colors"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
          <motion.div
            className="mt-2 text-xs text-muted-foreground group-hover:text-primary transition-colors"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="h-4 w-4 mx-auto" />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
