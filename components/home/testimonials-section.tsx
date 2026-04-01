"use client"

import { useInView } from "react-intersection-observer"
import { Quote, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    quote: "Partnering with AADVIK ASSET DISTRIBUTION has helped me grow my business with the right guidance, strong product basket, and continuous support.",
    name: "Kaushik Mondal",
    location: "South 24 Pgs",
  },
  {
    quote: "This platform not only gives products but also gives confidence to build long-term client relationships.",
    name: "Arunabh Banerjee",
    location: "Barasat, North 24 Pgs",
  },
  {
    quote: "Because of the strong leadership and training support, I feel proud to be part of this partner network.",
    name: "Somenath Pakhira",
    location: "Bally, Howrah",
  },
  {
    quote: "Transparency, trust and timely support make this partnership truly valuable.",
    name: "Ranjan Roy Chowdhury",
    location: "Baranagar, Kolkata",
  },
  {
    quote: "This is not just a distribution company, it is a platform that creates entrepreneurs.",
    name: "Pradip Mishra",
    location: "Park Street, Kolkata",
  },
  {
    quote: "Strong vision, ethical practices and a powerful platform – that's why I chose this partnership.",
    name: "Dipankar Sen",
    location: "Behala, Kolkata",
  },
  {
    quote: "If someone wants to build a serious career in financial distribution, this is the right place.",
    name: "Subhadip Chatterjee",
    location: "Arambagh, Hooghly",
  },
]

export function TestimonialsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden bg-muted/30">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div
          className={cn(
            "text-center mb-16 transition-all duration-700",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="inline-block px-4 py-1 bg-primary/10 rounded-full mb-4">
            <span className="text-sm font-medium text-primary">Partner Testimonials</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-sans font-medium text-foreground mb-4 leading-tight tracking-tight">
            What Our <span className="text-primary">Partners Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from our valued partners who have grown their business with Aadvik Asset Distribution.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={cn(
                "group transition-all duration-700",
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-full rounded-2xl p-6 bg-background border border-border/50 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 hover:border-primary/30">
                {/* Quote Icon */}
                <div className="absolute -top-3 -left-1 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <Quote className="h-5 w-5 text-primary" />
                </div>

                {/* Quote Text */}
                <p className="text-muted-foreground leading-relaxed mt-4 mb-6 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                    {testimonial.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors duration-300">
                      {testimonial.name}
                    </h4>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
