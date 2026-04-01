"use client"

import { useEffect, useRef, useState } from "react"
import { MessageSquare, Shield } from "lucide-react"

export function ContactHero() {
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect()
        if (rect.bottom > 0) {
          setScrollY(window.scrollY)
        }
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        />
      </div>

      {/* Floating Shapes */}
      <div
        className="absolute top-32 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      />
      <div
        className="absolute bottom-20 left-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"
        style={{ transform: `translateY(${-scrollY * 0.15}px)` }}
      />

      <div className="container relative mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <MessageSquare className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Reach Us</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-medium text-foreground leading-tight tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
            Request a <span className="text-primary">Quote Today</span>
          </h1>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            Let us help you achieve your financial goals. Our expert advisors are here to guide you towards investment success.
          </p>

          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AMFI Authorized Distributor</span>
          </div>
        </div>
      </div>
    </section>
  )
}
