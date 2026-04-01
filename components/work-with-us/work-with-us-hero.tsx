'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function WorkWithUsHero() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="space-y-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
          {/* Badge */}
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
            PARTNERSHIP OPPORTUNITIES
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium text-foreground leading-tight" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em', fontWeight: 500 }}>
            Grow Your Wealth With Us
          </h1>

          {/* Subheading */}
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join a network of successful partners and unlock opportunities to expand your financial advisory business while helping clients achieve their goals.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Become a Partner
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              href="#benefits" 
              className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-border rounded-lg text-foreground font-semibold hover:bg-card transition-colors"
            >
              Learn More
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
