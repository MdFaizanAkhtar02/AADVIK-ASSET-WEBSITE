import type { Metadata } from "next"
import { BlogHero } from "@/components/blog/blog-hero"
import { BlogGrid } from "@/components/blog/blog-grid"

export const metadata: Metadata = {
  title: "Financial Insights & Market Analysis | Aadvik Asset Distribution",
  description:
    "Expert articles on equity markets, mutual funds, stock trading, financial literacy, and investment strategies. Read premium content from finance professionals.",
}

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogGrid />
    </>
  )
}
