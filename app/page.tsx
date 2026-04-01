import { HeroSection } from "@/components/home/hero-section"
import { WelcomeSection } from "@/components/home/welcome-section"
import { ServicesSection } from "@/components/home/services-section"
import { InsightSection } from "@/components/home/insight-section"
import { WhyChooseUsSection } from "@/components/home/why-choose-us-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { DynamicBlogSection } from "@/components/home/dynamic-blog-section"
import { StartMFDSection } from "@/components/start-mfd-section"
import { KYCSection } from "@/components/kyc-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <ServicesSection />
      <InsightSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <StartMFDSection />
      <DynamicBlogSection />
      <KYCSection />
    </>
  )
}
