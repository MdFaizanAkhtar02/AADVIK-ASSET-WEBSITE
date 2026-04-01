"use client"

import Link from "next/link"
import { useInView } from "react-intersection-observer"
import { Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const blogPosts = [
  {
    slug: "role-of-financial-advisor",
    title: "The role of a financial advisor in helping you invest in mutual funds",
    excerpt:
      "A financial advisor serves as your trusted guide through the complex world of mutual fund investments. They help you understand your risk profile, identify suitable investment options, and create a personalized strategy aligned with your financial goals. With expert guidance, you can make informed decisions and navigate market volatility with confidence. Financial advisors analyze your current financial situation, assess your investment goals, and recommend a diversified portfolio that matches your risk tolerance. They also provide ongoing support, monitor your investments, and help you rebalance your portfolio as your life circumstances change. Whether you're a beginner or an experienced investor, having a professional advisor can significantly improve your investment outcomes and help you build long-term wealth.",
    date: "Jan 15, 2026",
    category: "Investment Tips",
  },
  {
    slug: "what-is-mutual-fund",
    title: "What is a mutual fund and how do Mutual Funds work? - Aadvik Asset",
    excerpt:
      "A mutual fund pools money from multiple investors to create a diversified portfolio of stocks, bonds, or other securities managed by professional fund managers. This democratizes investing by allowing individuals to access professionally managed portfolios with lower minimum investments. Understand the mechanics of how mutual funds generate returns through capital appreciation and dividends. Each investor receives shares proportional to their investment, and the fund manager continuously monitors and adjusts holdings based on market conditions and fund objectives. Mutual funds offer instant diversification, professional management, and transparency through regular reporting. Whether you're investing for retirement, education, or wealth creation, mutual funds provide a flexible and accessible way to participate in the market and potentially grow your investments over time.",
    date: "Jan 10, 2026",
    category: "Education",
  },
]

export function BlogSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div
          className={cn(
            "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 transition-all duration-700",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div>
            <div className="inline-block px-4 py-1 bg-primary/10 rounded-full mb-4">
              <span className="text-sm font-medium text-primary">Insights</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Latest from Our Blog
            </h2>
          </div>
          <Button asChild variant="outline" className="w-fit bg-transparent transition-all duration-300 hover:-translate-y-0.5">
            <Link href="/blog">
              View All Posts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.slug}
              className={cn(
                "group transition-all duration-700",
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <Link href={`/blog/${post.slug}`} className="block h-full">
                <div className="relative rounded-2xl p-4 bg-card border border-border/50 transition-all duration-500 overflow-hidden group-hover:shadow-2xl group-hover:shadow-primary/20 group-hover:scale-105 group-hover:-translate-y-4 group-hover:p-8 flex flex-col">
                  {/* Title - Always Visible */}
                  <div className="relative z-10">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
                      {post.title}
                    </h3>
                  </div>

                  {/* Content - Initially Blurred, Unblurs on Hover */}
                  <div className="relative z-10 flex flex-col blur-md group-hover:blur-none transition-all duration-500 flex-grow mt-4">
                    <div className="inline-block px-3 py-1 bg-primary/10 rounded-full mb-3 w-fit">
                      <span className="text-xs font-medium text-primary">
                        {post.category}
                      </span>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed text-sm line-clamp-2 group-hover:line-clamp-none flex-grow">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-border/30">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{post.date}</span>
                      </div>
                      <span className="inline-flex items-center text-xs font-semibold text-primary">
                        Read
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </span>
                    </div>
                  </div>

                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
