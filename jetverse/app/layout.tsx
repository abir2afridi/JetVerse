import type React from "react"
import type { Metadata } from "next"
import { Orbitron } from "next/font/google"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import "./globals.css"
import "../styles/matrix-background.css"

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "JetVerse - Explore the Evolution of Air Dominance",
  description:
    "Comprehensive fighter jet encyclopedia with technical specifications, operational history, and comparison tools",
  generator: "v0.app",
  keywords: "fighter jets, military aircraft, aviation, specifications, comparison",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`min-h-screen overflow-x-hidden font-sans ${orbitron.variable} ${inter.variable} antialiased`}>
        {/* Global matrix/corporate animated background (site-wide) */}
        <div className="corporate-background" aria-hidden>
          <div className="executive-overlay" />
          <div className="corporate-grid" />
          <div className="geometric-elements">
            <div className="geo-element geo-circle-1" />
            <div className="geo-element geo-square-1" />
            <div className="geo-element geo-triangle-1" />
            <div className="geo-element geo-hexagon-1" />
          </div>
          <div className="data-streams">
            <div className="data-stream stream-1" />
            <div className="data-stream stream-2" />
            <div className="data-stream stream-3" />
            <div className="data-stream stream-4" />
          </div>
          <div className="dots-matrix" />
          <div className="wave-patterns">
            <div className="wave-pattern wave-1" />
            <div className="wave-pattern wave-2" />
            <div className="wave-pattern wave-3" />
          </div>
        </div>
        <Suspense fallback={null}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem={true}
            disableTransitionOnChange
            themes={["light", "dark"]}
          >
            <div className="relative z-10">
              {children}
            </div>
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}

