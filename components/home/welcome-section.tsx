"use client"

import Image from "next/image"
import { useInView } from "react-intersection-observer"
import { Quote } from "lucide-react"
import { cn } from "@/lib/utils"

export function WelcomeSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Welcome Text */}
          <div
            className={cn(
              "space-y-6 transition-all duration-700",
              inView
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            )}
          >
            <div className="inline-block px-4 py-1 bg-primary/10 rounded-full">
              <span className="text-sm font-medium text-primary">Welcome</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-medium text-foreground leading-tight tracking-tight">
              Your Trusted Partner in{" "}
              <span className="text-primary">Financial Growth</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed transition-all duration-300 hover:scale-105 hover:text-foreground cursor-pointer origin-left">
              Welcome to Aadvik Asset Distribution - your trusted AMFI-authorized mutual fund distributor. Empowering your financial journey with expert guidance and personalized investment solutions.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">10+</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">Years of Excellence</p>
                <p className="text-sm text-muted-foreground">Serving Kolkata & Beyond</p>
              </div>
            </div>
          </div>

          {/* Visual Element - Professional Image */}
          <div
            className={cn(
              "transition-all duration-700 delay-200",
              inView
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            )}
          >
            <div className="relative group">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/20 group-hover:-translate-y-2">
                <Image
                  src="/images/financial-growth.jpg"
                  alt="Professional investment advisor discussing financial growth strategy"
                  width={500}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
                {/* Overlay gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
