"use client"

import Link from "next/link"
import { useInView } from "react-intersection-observer"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function StartMFDCTA() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-secondary/5 to-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div
          className={cn(
            "space-y-8 text-center transition-all duration-700",
            inView ? "opacity-100 scale-100" : "opacity-0 scale-95"
          )}
        >
          {/* Badge */}
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              NEW OPPORTUNITY
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-foreground leading-tight" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em', fontWeight: 500 }}>
            Ready to Start Your Mutual Fund Business?
          </h2>

          {/* Description */}
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join thousands of successful Mutual Fund Distributors with Aadvik Asset Distribution. Get trained, certified, and start earning today. No experience needed.
          </p>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 my-8">
            <div className="p-4 rounded-lg bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700">
              <p className="text-sm font-semibold text-foreground">Free NISM Training</p>
              <p className="text-xs text-muted-foreground mt-1">Comprehensive preparation included</p>
            </div>
            <div className="p-4 rounded-lg bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700">
              <p className="text-sm font-semibold text-foreground">Dedicated Support</p>
              <p className="text-xs text-muted-foreground mt-1">Relationship manager at every step</p>
            </div>
            <div className="p-4 rounded-lg bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700">
              <p className="text-sm font-semibold text-foreground">Unlimited Potential</p>
              <p className="text-xs text-muted-foreground mt-1">Build your client portfolio freely</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 rounded-lg font-semibold">
              <Link href="/start-mfd-journey">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8 rounded-lg font-semibold">
              <Link href="/work-with-us">
                Learn More About Partnership
              </Link>
            </Button>
          </div>

          {/* Footer Note */}
          <p className="text-xs text-muted-foreground">
            Registration takes less than 5 minutes. Start building your wealth today.
          </p>
        </div>
      </div>
    </section>
  )
}
