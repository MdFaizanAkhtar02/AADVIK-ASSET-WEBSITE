"use client"

import Image from "next/image"
import { useInView } from "react-intersection-observer"
import { Briefcase, GraduationCap, TrendingUp, Mail } from "lucide-react"
import { cn } from "@/lib/utils"

export function FounderSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary/3 to-transparent" />

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div
          className={cn(
            "text-center mb-16 transition-all duration-700",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="inline-block px-4 py-1 bg-primary/10 rounded-full mb-4">
            <span className="text-sm font-medium text-primary">Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-medium text-foreground text-balance tracking-tight">
            Meet Our Founder
          </h2>
        </div>

        {/* Founder Content */}
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            {/* Photo */}
            <div
              className={cn(
                "shrink-0 transition-all duration-700",
                inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              )}
            >
              <div className="relative w-64 h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 transition-all duration-500 hover:shadow-primary/20 hover:scale-[1.02]">
                <Image
                  src="/images/amit-datta.jpeg"
                  alt="Mr. Amit Datta - Founder & Managing Director of Aadvik Asset Distribution Pvt Ltd"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 256px, 288px"
                  priority
                />
              </div>
            </div>

            {/* Details */}
            <div
              className={cn(
                "flex-1 text-center md:text-left space-y-5 transition-all duration-700 delay-200",
                inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              )}
            >
              <div>
                <h3 className="text-2xl sm:text-3xl font-sans font-medium text-foreground tracking-tight">
                  Mr. Amit Datta
                </h3>
                <p className="text-primary font-semibold mt-1 text-lg">
                  Founder & Managing Director
                </p>
              </div>

              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Post Graduate in Financial Management and Marketing Management,
                Mr. Amit Datta has over 20 years of experience in financial
                services, including senior positions at Kotak and Tata. He has
                been a successful Mutual Fund Distributor for the past 8 years.
              </p>

              {/* Email */}
              <a
                href="mailto:amit.datta@aadvikasset.com"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors duration-300"
              >
                <Mail className="h-4 w-4" />
                <span className="text-sm font-medium">amit.datta@aadvikasset.com</span>
              </a>

              {/* Highlights */}
              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                {[
                  { icon: GraduationCap, label: "PG in Finance & Marketing" },
                  { icon: Briefcase, label: "20+ Years Experience" },
                  { icon: TrendingUp, label: "8 Years MF Distribution" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="group flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-primary/5 transition-all duration-300 hover:bg-primary/10 hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/10"
                  >
                    <item.icon className="h-5 w-5 text-primary shrink-0 transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-sm font-medium text-foreground">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
