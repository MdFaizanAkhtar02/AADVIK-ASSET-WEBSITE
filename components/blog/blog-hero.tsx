'use client'

import { ArrowRight, TrendingUp, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function BlogHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-4 overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-20 dark:opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(var(--color-primary-rgb), 0.05) 25%, rgba(var(--color-primary-rgb), 0.05) 26%, transparent 27%, transparent 74%, rgba(var(--color-primary-rgb), 0.05) 75%, rgba(var(--color-primary-rgb), 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(var(--color-primary-rgb), 0.05) 25%, rgba(var(--color-primary-rgb), 0.05) 26%, transparent 27%, transparent 74%, rgba(var(--color-primary-rgb), 0.05) 75%, rgba(var(--color-primary-rgb), 0.05) 76%, transparent 77%, transparent)`,
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        {/* Glowing Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse duration-4000" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse duration-5000" />
      </div>

      <div className="max-w-5xl mx-auto text-center space-y-8 relative">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
          <TrendingUp className="h-4 w-4 text-primary animate-bounce" />
          <span className="text-sm font-medium text-primary">Live Market Insights</span>
        </div>

        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-sans font-medium text-foreground leading-tight tracking-tight">
            Financial
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
              Intelligence Hub
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Expert analysis on equity markets, mutual funds, stock trading strategies, and financial literacy. Curated insights from leading finance publications and market professionals.
        </p>

        {/* Content Features */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl mx-auto mt-12 pt-8 border-t border-border/50">
          <div className="space-y-2">
            <div className="text-sm font-semibold text-foreground">Market Analysis</div>
            <p className="text-xs text-muted-foreground">Deep dives into market trends</p>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-semibold text-foreground">Investment Tips</div>
            <p className="text-xs text-muted-foreground">Practical guidance for investors</p>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-semibold text-foreground">Educational</div>
            <p className="text-xs text-muted-foreground">Learn financial concepts</p>
          </div>
        </div>
      </div>
    </section>
  )
}
