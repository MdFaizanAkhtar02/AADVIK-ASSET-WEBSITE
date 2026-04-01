"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Shield, Award, MapPin } from "lucide-react"

export function AboutHero() {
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
      className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20"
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

      <div className="container relative mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">AMFI Certified</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Kolkata&apos;s #1</span>
            </div>
          </div>

          {/* Logo */}
          <div className="flex justify-center animate-in fade-in slide-in-from-bottom-5 duration-700 delay-75">
            <div className="relative w-20 h-20">
              <Image
                src="/images/aadvik-logo.jpeg"
                alt="Aadvik Asset Distribution Logo"
                fill
                className="object-cover rounded-xl"
                sizes="80px"
                priority
              />
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-medium text-foreground leading-tight tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
            Why Choose <span className="text-primary">Us</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 transition-all duration-300 hover:scale-105 hover:text-foreground cursor-pointer">
            Choose us for expert, AMFI-certified guidance and a personalized approach to your investments. We provide transparent, tailored solutions to help you work towards your financial goals with confidence.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-8 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500">
            {[
              { icon: Award, label: "Expert Certified", value: "AMFI Authorized" },
              { icon: MapPin, label: "Based in Kolkata", value: "Local Expertise" },
              { icon: Shield, label: "Safe & Secure", value: "Your Trust Matters" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
