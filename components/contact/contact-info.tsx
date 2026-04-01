"use client"

import { useInView } from "react-intersection-observer"
import { MapPin, Phone, Mail, Clock, Shield } from "lucide-react"
import { cn } from "@/lib/utils"

const contactDetails = [
  {
    icon: MapPin,
    title: "Office",
    content: "Trust House 4th Floor, Room No. 3, 32 A C R Avenue, Kolkata - 700012",
  },
  {
    icon: Phone,
    title: "Phone",
    content: ["+91-9830060355", "+91 8617791715"],
    links: ["tel:+919830060355", "tel:+918617791715"],
  },
  {
    icon: Mail,
    title: "Email",
    content: ["reachus@aadvikasset.com", "amit.datta@aadvikasset.com"],
    links: ["mailto:reachus@aadvikasset.com", "mailto:amit.datta@aadvikasset.com"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: "Monday - Saturday: 10:00 AM - 7:00 PM",
  },
]

export function ContactInfo() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 delay-200",
        inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
      )}
    >
      <div className="space-y-6">
        {/* AMFI Trust Badge */}
        <div className="bg-primary/5 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg">AMFI Authorized</h3>
              <p className="text-sm text-muted-foreground">
                Certified Mutual Fund Distributor
              </p>
            </div>
          </div>
        </div>

        {/* Contact Cards */}
        {contactDetails.map((detail, index) => (
          <div
            key={detail.title}
            className="rounded-xl p-6 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-0.5"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <detail.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">{detail.title}</h3>
                {Array.isArray(detail.content) ? (
                  <div className="space-y-1">
                    {detail.content.map((item, idx) => (
                      <p key={idx}>
                        {detail.links ? (
                          <a
                            href={detail.links[idx]}
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            {item}
                          </a>
                        ) : (
                          <span className="text-muted-foreground">{item}</span>
                        )}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">{detail.content}</p>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <a
            href="tel:+919830060355"
            className="flex items-center justify-center gap-2 p-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20 font-medium"
          >
            <Phone className="h-5 w-5" />
            Call Now
          </a>
          <a
            href="mailto:reachus@aadvikasset.com"
            className="flex items-center justify-center gap-2 p-4 bg-secondary text-secondary-foreground rounded-xl hover:bg-secondary/80 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg font-medium"
          >
            <Mail className="h-5 w-5" />
            Email Us
          </a>
        </div>
      </div>
    </div>
  )
}
