"use client"

import { useEffect, useState } from "react"
import { createClient } from "@supabase/supabase-js"
import Link from "next/link"
import { useInView } from "react-intersection-observer"
import { ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Blog {
  id: string
  title: string
  excerpt: string
  slug: string
  category: string
  read_time: number
  published_at: string
  image_url: string
}

export function DynamicBlogSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: false })
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true)
        setError(false)

        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
        const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

        if (!supabaseUrl || !supabaseKey) {
          setError(true)
          return
        }

        const supabase = createClient(supabaseUrl, supabaseKey)

        // Fetch blogs from Supabase
        const { data, error: fetchError } = await supabase
          .from("blogs")
          .select("*")
          .order("published_at", { ascending: false })
          .limit(6)

        if (fetchError) {
          setError(true)
          return
        }

        if (data) {
          setBlogs(data)
        }
      } catch {
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchBlogs()

    // Refresh blogs every 30 seconds for live updates
    const interval = setInterval(fetchBlogs, 30000)
    return () => clearInterval(interval)
  }, [])

  // Use default blogs if Supabase fails
  const defaultBlogs: Blog[] = [
    {
      id: "1",
      title: "How to Start Your Mutual Fund Journey in 2026",
      excerpt: "A comprehensive guide for beginners looking to start investing in mutual funds with the right strategies and mindset.",
      slug: "how-to-start-mutual-fund-journey",
      category: "Investment Tips",
      read_time: 5,
      published_at: new Date().toISOString(),
      image_url: "/images/mutual-funds.jpg",
    },
    {
      id: "2",
      title: "Understanding Market Volatility and Long-term Growth",
      excerpt: "Learn how to navigate market fluctuations and maintain a steady investment approach for consistent wealth building.",
      slug: "understanding-market-volatility",
      category: "Market Analysis",
      read_time: 7,
      published_at: new Date(Date.now() - 86400000).toISOString(),
      image_url: "/images/financial-growth.jpg",
    },
    {
      id: "3",
      title: "Diversification: The Key to Reducing Investment Risk",
      excerpt: "Explore why portfolio diversification matters and how to build a balanced investment portfolio suited to your goals.",
      slug: "diversification-key-to-reducing-risk",
      category: "Educational",
      read_time: 6,
      published_at: new Date(Date.now() - 172800000).toISOString(),
      image_url: "/images/wealth-building.jpg",
    },
    {
      id: "4",
      title: "Top Mutual Fund Schemes for 2026: Expert Analysis",
      excerpt: "A detailed analysis of the best performing mutual fund schemes and which ones align with your investment objectives.",
      slug: "top-mutual-fund-schemes-2026",
      category: "Investment Tips",
      read_time: 8,
      published_at: new Date(Date.now() - 259200000).toISOString(),
      image_url: "/images/financial-growth.jpg",
    },
    {
      id: "5",
      title: "SIP vs Lump Sum: Which Investment Method is Right for You?",
      excerpt: "Compare the benefits of Systematic Investment Plans and lump sum investments to find the right approach for your finances.",
      slug: "sip-vs-lump-sum",
      category: "Educational",
      read_time: 6,
      published_at: new Date(Date.now() - 345600000).toISOString(),
      image_url: "/images/mutual-funds.jpg",
    },
    {
      id: "6",
      title: "Tax-Efficient Investing: Maximize Your Returns",
      excerpt: "Understand tax implications of mutual fund investments and strategies to optimize your after-tax returns.",
      slug: "tax-efficient-investing",
      category: "Market Analysis",
      read_time: 7,
      published_at: new Date(Date.now() - 432000000).toISOString(),
      image_url: "/images/wealth-building.jpg",
    },
  ]

  const displayBlogs = blogs.length > 0 ? blogs : defaultBlogs

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          className={cn(
            "text-center mb-16 transition-all duration-700",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          )}
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-sans)", letterSpacing: "-0.02em", fontWeight: 500 }}
          >
            Investment Insights & Market Analysis
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay informed with our latest articles on mutual funds, market trends, and wealth building strategies
          </p>
        </div>

        {/* Blog Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-muted-foreground">Loading latest articles...</p>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayBlogs.map((blog, index) => (
              <article
                key={blog.id}
                className={cn(
                  "group rounded-2xl overflow-hidden bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-700 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-2",
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-primary/10">
                  <img
                    src={blog.image_url}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                      {blog.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{blog.read_time} min read</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                    {blog.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {blog.excerpt}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/30">
                    <span className="text-xs text-muted-foreground">
                      {new Date(blog.published_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="p-0 h-auto text-primary hover:bg-transparent group/btn"
                    >
                      <Link href={`/blog/${blog.slug}`}>
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* CTA */}
        <div
          className={cn(
            "text-center mt-12 transition-all duration-700",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          )}
        >
          <Button asChild size="lg" className="px-8 py-6 text-base rounded-full">
            <Link href="/blog">
              View All Articles
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        {/* Live Update Indicator */}
        {!error && blogs.length > 0 && (
          <div className="text-center mt-8">
            <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Live updates - refreshing every 30 seconds
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
