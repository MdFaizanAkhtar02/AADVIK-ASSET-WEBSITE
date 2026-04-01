"use client"

import Link from "next/link"
import { useInView } from "react-intersection-observer"
import { ShieldCheck, Headphones, TrendingUp, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    description: "AMFI-certified processes ensuring transparency and security in all your investments.",
    href: "/about",
  },
  {
    icon: Headphones,
    title: "24x7 Support",
    description: "Dedicated support for your investment needs, anytime, anywhere.",
    href: "/contact",
  },
  {
    icon: TrendingUp,
    title: "Growth Potential",
    description: "Strategic investment options designed to help your wealth grow over time.",
    href: "/about",
  },
]

export function WhyChooseUsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div
            className={cn(
              "transition-all duration-700",
              inView
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            )}
          >
            <div className="inline-block px-4 py-1 bg-primary/10 rounded-full mb-4">
              <span className="text-sm font-medium text-primary">Why Choose Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-medium text-foreground mb-6 leading-tight tracking-tight">
              Your Financial Success is{" "}
              <span className="text-primary">Our Priority</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 transition-all duration-300 hover:scale-105 hover:text-foreground cursor-pointer">
              Our AMFI-certified expertise ensures your investments are managed with integrity and transparency. We focus on delivering personalized solutions tailored to your financial objectives.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
            >
              <Link href="/about">
                Learn More
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={cn(
                  "group transition-all duration-700",
                  inView
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-12"
                )}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="relative rounded-2xl p-6 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 hover:scale-[1.02]">
                  <div className="flex items-start gap-5">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 transition-all duration-500 group-hover:bg-primary/20 group-hover:scale-110">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        {feature.description}
                      </p>
                      <Link
                        href={feature.href}
                        className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-300"
                      >
                        Know More
                        <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </Link>
                    </div>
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
