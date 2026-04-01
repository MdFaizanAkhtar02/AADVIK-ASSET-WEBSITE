import type { Metadata } from "next"
import { WorkWithUsHero } from "@/components/work-with-us/work-with-us-hero"
import { PartnerBenefits } from "@/components/work-with-us/partner-benefits"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { StartMFDSection } from "@/components/start-mfd-section"
import { KYCSection } from "@/components/kyc-section"

export const metadata: Metadata = {
  title: "Work With Us - Partner With Aadvik Asset Distribution",
  description:
    "Join our network of successful partners. Learn about partner onboarding, benefits, services, and growth opportunities with Aadvik Asset Distribution.",
}

export default function WorkWithUsPage() {
  return (
    <>
      <WorkWithUsHero />
      <PartnerBenefits />
      <TestimonialsSection />
      <StartMFDSection />
      <KYCSection />
    </>
  )
}
