"use client"

import Image from "next/image"
import Link from "next/link"
import { useInView } from "react-intersection-observer"
import { TrendingUp, Landmark, Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: TrendingUp,
    title: "Mutual Fund",
    shortDescription: "Diversified investments managed by professionals for balanced growth and wealth creation.",
    fullDescription:
      "Mutual funds offer professionally managed, diversified investments suitable for all risk profiles. Choose from equity funds for growth, debt funds for stability, or hybrid funds for balance. We offer SIP options for regular investing, lump sum investments, and tax-saving schemes (ELSS). With market-linked returns and professional fund management, mutual funds help you work towards your financial goals. Our team guides you through scheme selection, risk assessment, and portfolio optimization.",
    href: "/contact",
  },
  {
    icon: Landmark,
    title: "Fixed Instruments",
    shortDescription: "Relatively stable returns with lower risk for capital preservation.",
    fullDescription:
      "Fixed instruments provide predictable returns with lower volatility, making them ideal for conservative investors. These include fixed deposits, bonds, and other debt securities that offer regular income. While returns may vary based on market conditions and interest rate changes, these instruments focus on capital preservation. They're suitable for near-term goals, emergency funds, and risk-averse investors. We help you select instruments that match your investment horizon, liquidity needs, and income requirements.",
    href: "/contact",
  },
  {
    icon: Shield,
    title: "National Pension System",
    shortDescription: "Government-backed scheme for secure, long-term retirement savings.",
    fullDescription:
      "NPS is a regulated, government-backed pension scheme designed for long-term retirement planning. Enjoy significant tax benefits under Section 80CCD(1) and 80CCD(1B) with contributions up to 50% of salary. Choose from various fund options (equity, debt, or balanced) based on your risk appetite and retirement timeline. NPS offers flexibility to contribute at your own pace with low fund management costs. Upon retirement, you can withdraw a lump sum or opt for a pension, ensuring financial security in your post-retirement years.",
    href: "/contact",
  },
]

export function ServicesSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 md:py-32 relative">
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
            Explore our range of investment options tailored to meet your financial goals
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Visual Element */}
          <div
            className={cn(
              "transition-all duration-700",
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            )}
          >
            <div className="relative group">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/20 group-hover:-translate-y-2">
                <Image
                  src="/images/mutual-funds.jpg"
                  alt="Mutual fund diversification and investment visualization"
                  width={500}
                  height={400}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          </div>

          {/* Services Cards */}
          <div className="space-y-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={cn(
                  "group transition-all duration-700",
                  inView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                )}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="relative h-full rounded-2xl p-6 md:p-7 transition-all duration-500 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-2 hover:scale-[1.02] border border-transparent hover:border-primary/20">
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 transition-all duration-500 group-hover:bg-primary/20 group-hover:scale-110">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed transition-all duration-500 line-clamp-2 blur-sm group-hover:blur-none group-hover:line-clamp-none group-hover:text-foreground cursor-pointer">
                      {service.fullDescription}
                    </p>

                    {/* CTA */}
                    <Button
                      asChild
                      variant="ghost"
                      className="p-0 h-auto font-semibold text-primary hover:text-primary/80 hover:bg-transparent group/btn mt-3"
                    >
                      <Link href={service.href}>
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
