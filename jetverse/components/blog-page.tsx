"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Clock, User, ArrowRight, TrendingUp, Calendar } from "lucide-react"
import Link from "next/link"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  publishDate: string
  readTime: number
  category: string
  tags: string[]
  image: string
  featured: boolean
}

export function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("newest")

  // Mock blog data
  const blogPosts: BlogPost[] = [
    {
      id: "fastest-fighter-jets",
      title: "The Fastest Fighter Jets Ever Built: Breaking the Sound Barrier",
      excerpt:
        "Explore the incredible speeds achieved by military aircraft, from the first supersonic fighters to modern hypersonic concepts.",
      content: "Full article content would go here...",
      author: "Aviation Expert",
      publishDate: "2024-01-15",
      readTime: 8,
      category: "Technology",
      readTime: "8 min read",
      image: "/f-22-raptor-stealth-fighter-jet.jpg",
      tags: ["stealth", "technology", "f-22", "b-2"],
      content: "Stealth technology represents one of the most significant advances in military aviation. The journey began in the 1970s with the development of the F-117 Nighthawk, which introduced angular surfaces designed to scatter radar waves. This revolutionary approach laid the groundwork for modern stealth fighters like the F-22 Raptor and F-35 Lightning II. Today's stealth aircraft employ sophisticated radar-absorbing materials, carefully designed airframe shapes, and advanced electronic warfare systems to minimize their detectability across multiple spectrums."
    },
    {
      id: 2,
      title: "F-35 Lightning II: The Most Expensive Fighter Program",
      excerpt: "Analyzing the costs, capabilities, and controversies surrounding the Joint Strike Fighter program.",
      author: "Defense Analyst",
      date: "2024-01-10",
      category: "Analysis",
      readTime: "12 min read",
      image: "/f-35-lightning-ii-multirole-stealth-fighter.jpg",
      tags: ["f-35", "jsf", "cost", "analysis"],
      content: "The F-35 Lightning II program, with a total cost exceeding $1.7 trillion over its lifetime, represents the most expensive military weapons system in history. Despite cost overruns and technical challenges, the F-35 has become a cornerstone of NATO air power, with over 800 aircraft delivered to multiple nations. The program's three variants - the conventional F-35A, carrier-based F-35C, and VTOL F-35B - demonstrate unprecedented versatility in modern combat operations."
    },
    {
      id: 3,
      title: "Russian Su-57: Catching Up in the Stealth Race",
      excerpt: "Russia's answer to American 5th generation fighters faces production challenges and export opportunities.",
      author: "Military Correspondent",
      date: "2024-01-05",
      category: "International",
      readTime: "10 min read",
      excerpt:
        "Explore ambitious fighter jet programs that were cancelled before reaching production, and their potential impact on aviation.",
      content: "Full article content would go here...",
      author: "Aviation Historian",
      publishDate: "2024-01-08",
      readTime: 15,
      category: "History",
      tags: ["Cancelled", "Prototypes", "What If"],
      image: "/fighter-jet-maintenance.jpg",
      featured: false,
    },
    {
      id: "future-6th-generation",
      title: "6th Generation Fighters: The Future of Air Superiority",
      excerpt:
        "What will the next generation of fighter aircraft look like? Explore emerging technologies and concepts shaping future air combat.",
      content: "Full article content would go here...",
      author: "Future Tech Analyst",
      publishDate: "2024-01-05",
      readTime: 11,
      category: "Future Tech",
      tags: ["6th Generation", "AI", "Future"],
      image: "/su-57-felon-russian-stealth-fighter.jpg",
      featured: true,
    },
    {
      id: "pilot-training-evolution",
      title: "How Fighter Pilot Training Has Evolved Over Decades",
      excerpt:
        "From basic flight training to advanced simulation, discover how pilot preparation has adapted to modern fighter capabilities.",
      content: "Full article content would go here...",
      author: "Training Specialist",
      publishDate: "2024-01-03",
      readTime: 9,
      category: "Training",
      tags: ["Pilots", "Training", "Simulation"],
      image: "/fighter-jet-cockpit.jpg",
      featured: false,
    },
  ]

  const categories = ["All", ...new Set(blogPosts.map((post) => post.category))]
  const featuredPosts = blogPosts.filter((post) => post.featured)

  const filteredPosts = blogPosts
    .filter((post) => {
      const matchesSearch = searchQuery
        ? post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
        : true

      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory

      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
        case "oldest":
          return new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime()
        case "popular":
          return b.readTime - a.readTime // Mock popularity by read time
        default:
          return 0
      }
    })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Aviation Blog & Articles</h1>
        <p className="text-lg text-muted-foreground text-pretty">
          In-depth analysis, historical insights, and future perspectives on military aviation
        </p>
      </div>

      {/* Featured Posts */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold">Featured Articles</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {featuredPosts.map((post) => (
            <Card key={post.id} className="group hover:shadow-lg transition-all duration-300 border-border bg-card">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-background/90 backdrop-blur">
                    Featured
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(post.publishDate)}</span>
                  <Clock className="h-4 w-4 ml-2" />
                  <span>{post.readTime} min read</span>
                </div>
                <CardTitle className="text-lg text-balance leading-tight">{post.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground text-pretty">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <Badge variant="outline">{post.category}</Badge>
                </div>
                <Button asChild className="w-full">
                  <Link href={`/blog/${post.id}`}>
                    Read Article
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles, topics, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border"
            />
          </div>
          <div className="flex gap-2">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40 bg-card border-border">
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
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-32 bg-card border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
                <SelectItem value="popular">Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <span>Showing {filteredPosts.length} articles</span>
          {(searchQuery || selectedCategory !== "All") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("All")
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
      </div>

      {/* All Posts */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">All Articles</h2>
        {filteredPosts.length === 0 ? (
          <Card className="border-border bg-card">
            <CardContent className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold mb-2">No articles found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-lg transition-all duration-300 border-border bg-card">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="outline" className="bg-background/90 backdrop-blur text-xs">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(post.publishDate)}</span>
                    <Clock className="h-3 w-3 ml-2" />
                    <span>{post.readTime} min</span>
                  </div>
                  <CardTitle className="text-base text-balance leading-tight">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground text-pretty line-clamp-2">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/blog/${post.id}`}>
                        Read
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Newsletter Signup */}
      <div className="mt-16">
        <Card className="border-border bg-card">
          <CardContent className="text-center py-12">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Subscribe to our newsletter for the latest articles on military aviation and fighter jet technology
            </p>
            <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <Input placeholder="Enter your email" className="flex-1 bg-background border-border" />
              <Button>Subscribe</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
