"use client"

import { useInView } from "react-intersection-observer"
import { MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

const locations = [
  {
    title: "Branch Office",
    address: "Trust House 4th Floor, Room No. 3, 32 A C R Avenue, Kolkata - 700012",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.1234567890!2d88.3521!3d22.5726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDM0JzIxLjQiTiA4OMKwMjEnMDcuNiJF!5e0!3m2!1sen!2sin!4v1234567890",
  },
]

export function MapSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className={cn(
            "text-center max-w-2xl mx-auto mb-12 transition-all duration-700",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="inline-block px-4 py-1 bg-primary/10 rounded-full mb-4">
            <span className="text-sm font-medium text-primary">Our Locations</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-sans font-medium text-foreground mb-4 tracking-tight">
            Visit Our Office
          </h2>
          <p className="text-muted-foreground">
            Find us at our offices in Kolkata. We are always ready to welcome you.
          </p>
        </div>

        {/* Maps Grid */}
        <div className="grid md:grid-cols-1 lg:w-2/3 lg:mx-auto gap-8">
          {locations.map((location, index) => (
            <div
              key={location.title}
              className={cn(
                "transition-all duration-700",
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-1">
                {/* Map */}
                <div className="aspect-video w-full bg-muted">
                  <iframe
                    src={location.embedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map of ${location.title}`}
                    className="w-full h-full"
                  />
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{location.title}</h3>
                      <p className="text-sm text-muted-foreground">{location.address}</p>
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
