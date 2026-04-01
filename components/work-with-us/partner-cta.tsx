'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function PartnerCTA() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 p-12 md:p-16 text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          {/* Heading */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-bodoni)', letterSpacing: '0.05em' }}>
              Join Our Growing Partner Network
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Whether you're an experienced financial advisor or just starting your journey, Aadvik Asset Distribution provides the tools, support, and platform you need to succeed.
            </p>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 py-8 border-y border-primary/20">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary">500+</div>
              <p className="text-sm text-muted-foreground mt-2">Active Partners</p>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary">₹5000+Cr</div>
              <p className="text-sm text-muted-foreground mt-2">AUM Managed</p>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary">95%</div>
              <p className="text-sm text-muted-foreground mt-2">Partner Retention</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Apply Now
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
            >
              Schedule a Call
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          {/* Footer note */}
          <p className="text-sm text-muted-foreground">
            Questions? Reach out to our partnership team at <span className="text-primary font-semibold">partnerships@aadvikasset.com</span>
          </p>
        </div>
      </div>
    </section>
  )
}
