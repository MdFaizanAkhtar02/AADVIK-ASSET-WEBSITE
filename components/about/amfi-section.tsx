"use client"

import { useInView } from "react-intersection-observer"
import { Shield, Award, CheckCircle2, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

const certifications = [
  {
    icon: Shield,
    title: "AMFI Registered",
    description: "Association of Mutual Funds in India certified distributor",
    fullDescription: "Our AMFI registration demonstrates our commitment to professionalism and ethical conduct in the mutual fund industry. We comply with all AMFI regulatory requirements and undergo regular training to stay updated with market trends and compliance standards.",
  },
  {
    icon: Award,
    title: "Expert Advisors",
    description: "Qualified financial professionals at your service",
    fullDescription: "Our experienced and certified financial advisors bring extensive knowledge in mutual funds and investment strategies. We take a personalized approach, understanding your goals and risk tolerance to develop customized investment strategies.",
  },
  {
    icon: CheckCircle2,
    title: "Compliance First",
    description: "Adhering to all regulatory requirements",
    fullDescription: "Compliance is the cornerstone of our operations. We strictly adhere to SEBI, RBI, and AMFI requirements with robust audits, KYC norms, and transparent communication to protect your interests.",
  },
  {
    icon: MapPin,
    title: "Kolkata Based",
    description: "Proudly serving Kolkata and surrounding areas",
    fullDescription: "Headquartered in Kolkata, we offer personalized service and deep understanding of the local financial landscape. Our team is rooted in Kolkata's business community, serving as trusted financial partners.",
  },
]

export function AMFISection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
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
              <span className="text-sm font-medium text-primary">Our Credentials</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-medium text-foreground mb-6 leading-tight tracking-tight">
              AMFI Authorized{" "}
              <span className="text-primary">Mutual Fund Distributor</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              As an AMFI-authorized mutual fund distributor, we adhere to the highest standards of professionalism and ethics. Our certification ensures that you receive expert guidance from qualified professionals who are committed to your financial well-being.
            </p>

            {/* AMFI Badge */}
            <div className="inline-flex items-center gap-4 p-4 bg-primary/5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="font-bold text-foreground text-lg">AMFI Registered</p>
                <p className="text-sm text-muted-foreground">Mutual Fund Distributor</p>
              </div>
            </div>
          </div>

          {/* Certifications Grid */}
          <div className="grid sm:grid-cols-2 gap-1">
            {certifications.map((cert, index) => (
              <div
                key={cert.title}
                className={cn(
                  "group transition-all duration-700",
                  inView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative rounded-xl p-3 transition-all duration-500 overflow-hidden hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 hover:scale-105 group-hover:p-6">
                  {/* Title - Always Visible */}
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2 transition-all duration-500 group-hover:bg-primary/20 group-hover:scale-110 group-hover:mb-3">
                      <cert.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground text-base group-hover:text-lg group-hover:text-primary transition-all duration-300">{cert.title}</h3>
                  </div>

                  {/* Description - Initially Hidden, Shows on Hover */}
                  <div className="relative z-10 flex flex-col opacity-0 group-hover:opacity-100 transition-all duration-500 mt-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {cert.fullDescription}
                    </p>
                  </div>

                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
