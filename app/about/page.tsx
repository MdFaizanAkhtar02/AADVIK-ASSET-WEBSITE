import type { Metadata } from "next"
import { AboutHero } from "@/components/about/about-hero"
import { FounderSection } from "@/components/about/founder-section"
import { ServicesGrid } from "@/components/about/services-grid"
import { WhyChooseCards } from "@/components/about/why-choose-cards"
import { AMFISection } from "@/components/about/amfi-section"
import { CTASection } from "@/components/about/cta-section"

export const metadata: Metadata = {
  title: "About & Services | Aadvik Asset Distribution Pvt Ltd",
  description:
    "Learn about Aadvik Asset Distribution Pvt Ltd - Kolkata's #1 AMFI-authorized mutual fund distributor. Explore our services: Mutual Funds, Fixed Instruments, and National Pension System.",
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <FounderSection />
      <ServicesGrid />
      <WhyChooseCards />
      <AMFISection />
      <CTASection />
    </>
  )
}
