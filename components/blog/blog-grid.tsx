"use client"

import Link from "next/link"
import { Clock } from "lucide-react"
import { blogPosts } from "@/lib/blog-posts"
import { cn } from "@/lib/utils"

export function BlogGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-sans font-medium text-foreground mb-4 tracking-tight">
            Featured Articles
          </h2>
          <p className="text-muted-foreground text-lg">
            Expert insights on equity markets, mutual funds, and investment strategies
          </p>
        </div>

        {/* Articles List */}
        <div className="space-y-4">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={cn(
                "group block border border-border/50 hover:border-primary/50 rounded-lg p-6 transition-all duration-300 hover:shadow-md hover:bg-card/30"
              )}
            >
              <div className="flex flex-col gap-3">
                {/* Category */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                    {post.category}
                  </span>
                  <div className="text-xs text-muted-foreground">
                    {post.date} {post.time && `at ${post.time}`}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Meta Footer */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime} read
                    </div>
                  </div>
                  <span className="text-primary text-sm font-medium group-hover:translate-x-1 transition-transform">
                    Read →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 p-8 bg-card border border-border/50 rounded-lg">
          <h3 className="text-2xl font-sans font-medium text-foreground mb-3 tracking-tight">
            Get Weekly Market Updates
          </h3>
          <p className="text-muted-foreground mb-6">
            Subscribe to receive curated articles and investment insights directly in your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-background border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded font-medium hover:bg-primary/90 transition-colors text-sm whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
