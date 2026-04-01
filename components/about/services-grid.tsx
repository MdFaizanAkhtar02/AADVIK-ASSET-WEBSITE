"use client"

import { useState } from "react"
import Link from "next/link"
import { useInView } from "react-intersection-observer"
import { TrendingUp, Landmark, Shield, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const services = [
  {
    id: "mutual-fund",
    icon: TrendingUp,
    title: "Mutual Fund",
    shortDesc: "Diversified investments managed by professionals",
    fullDesc:
      "Mutual funds offer diversified investments managed by professionals for balanced growth. Returns are subject to market conditions.",
    features: [
      "Professional fund management",
      "Diversified portfolio options",
      "Suitable for all risk profiles",
      "SIP and lump sum options",
      "Tax-saving schemes (ELSS)",
    ],
  },
  {
    id: "fixed-instruments",
    icon: Landmark,
    title: "Fixed Instruments",
    shortDesc: "Relatively stable returns with lower risk",
    fullDesc:
      "Fixed instruments aim to provide relatively stable returns with lower risk, though actual performance may vary based on market conditions.",
    features: [
      "Relatively stable returns",
      "Lower risk investment option",
      "Regular income options",
      "Capital preservation focus",
      "Various tenure options",
    ],
  },
  {
    id: "nps",
    icon: Shield,
    title: "National Pension System",
    shortDesc: "Government-backed retirement savings",
    fullDesc:
      "NPS is a government-backed scheme for secure, long-term retirement savings with market-linked returns.",
    features: [
      "Government regulated",
      "Tax benefits under 80CCD",
      "Flexible contribution",
      "Pension after retirement",
      "Low fund management cost",
    ],
  },
]

export function ServicesGrid() {
  const [activeTab, setActiveTab] = useState(services[0].id)
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const activeService = services.find((s) => s.id === activeTab) || services[0]

  return (
    <section ref={ref} id="services" className="py-20 md:py-32 relative scroll-mt-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className={cn(
            "text-center max-w-2xl mx-auto mb-16 transition-all duration-700",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="inline-block px-4 py-1 bg-primary/10 rounded-full mb-4">
            <span className="text-sm font-medium text-primary">Our Services</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-sans font-medium text-foreground mb-4 tracking-tight">
            Comprehensive Financial Solutions
          </h2>
          <p className="text-muted-foreground">
            Explore our range of investment options designed to help you work towards your financial goals
          </p>
        </div>

        {/* Mobile Tabs */}
        <div className="md:hidden mb-8">
          <div className="flex overflow-x-auto gap-2 pb-2 -mx-4 px-4 scrollbar-hide">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-3 rounded-full whitespace-nowrap transition-all duration-300",
                  activeTab === service.id
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-primary/5 text-muted-foreground hover:bg-primary/10"
                )}
              >
                <service.icon className="h-4 w-4" />
                <span className="text-sm font-medium">{service.title}</span>
              </button>
            ))}
          </div>

          {/* Active Service Content - Mobile */}
          <div
            className={cn(
              "rounded-2xl p-6 transition-all duration-500",
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <activeService.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              {activeService.title}
            </h3>
            <p className="text-muted-foreground mb-6">{activeService.fullDesc}</p>
            <ul className="space-y-3 mb-6">
              {activeService.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={cn(
                "group transition-all duration-700",
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative h-full rounded-2xl p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-3 hover:scale-[1.02]">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-secondary/3 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-primary/20 group-hover:scale-110">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">{service.fullDesc}</p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Single Contact Us Button */}
        <div className="text-center mt-16">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:scale-105">
            <Link href="/contact">
              Contact Us For More Information
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-muted-foreground text-center mt-8">
          Mutual fund investments are subject to market risks. Please read all scheme related documents carefully before investing.
        </p>
      </div>
    </section>
  )
}
