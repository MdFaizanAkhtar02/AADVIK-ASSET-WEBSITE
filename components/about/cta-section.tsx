"use client"

import Link from "next/link"
import { useInView } from "react-intersection-observer"
import { ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function CTASection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div
          className={cn(
            "max-w-3xl mx-auto text-center transition-all duration-700",
            inView ? "opacity-100 scale-100" : "opacity-0 scale-95"
          )}
        >
          <div className="rounded-3xl p-8 md:p-12 transition-all duration-500">
            <div className="inline-block px-4 py-1 bg-primary/10 rounded-full mb-6">
              <span className="text-sm font-medium text-primary">Get Started</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-medium text-foreground mb-4 tracking-tight">
              Ready to Grow Your Wealth?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Take the first step towards your financial goals. Request a callback and our experts will guide you through the best investment options suited to your needs.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1"
              >
                <Link href="/contact">
                  Request a Quote Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg rounded-full bg-transparent transition-all duration-300 hover:-translate-y-1"
              >
                <a href="tel:+919830060355">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>

            {/* Trust Badge */}
            <div className="mt-8 pt-8">
              <p className="text-sm text-muted-foreground">
                Trusted by <span className="font-semibold text-foreground">500+</span> clients in Kolkata
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Mutual fund investments are subject to market risks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
