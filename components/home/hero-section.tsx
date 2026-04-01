"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Grid Pattern */}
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
        className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      />
      <div
        className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
        style={{ transform: `translateY(${-scrollY * 0.15}px)` }}
      />

      <div className="container relative mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* AMFI Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="text-sm font-medium text-foreground">
              AMFI AUTHORISED MUTUAL FUND DISTRIBUTOR
            </span>
          </div>

          {/* Logo */}
          <div className="flex justify-center animate-in fade-in slide-in-from-bottom-5 duration-700 delay-75">
            <div className="relative w-24 h-24 md:w-32 md:h-32">
              <Image
                src="/images/aadvik-logo.jpeg"
                alt="Aadvik Asset Distribution Logo"
                fill
                className="object-cover rounded-2xl"
                sizes="(max-width: 768px) 96px, 128px"
                priority
              />
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150 font-sans tracking-tight" style={{ fontWeight: 500 }}>
            <span className="block">Aadvik Asset</span>
            <span className="block text-primary">Distribution</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl sm:text-2xl md:text-3xl font-medium text-muted-foreground animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            Empowering People
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 group"
            >
              <Link href="/contact">
                Request a Quote Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg rounded-full border-2 hover:bg-primary/5 bg-transparent transition-all duration-300 hover:-translate-y-1"
            >
              <Link href="/about">Know More</Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-12 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-700">
            {[
              { label: "#1 in Kolkata", value: "Mutual Fund Distributor" },
              { label: "AMFI", value: "Certified" },
              { label: "Expert", value: "Financial Guidance" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <p className="text-2xl font-bold text-primary">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-muted-foreground" />
      </div>
    </section>
  )
}
