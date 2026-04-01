import type { Metadata } from "next"
import { ContactHero } from "@/components/contact/contact-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"
import { MapSection } from "@/components/contact/map-section"

export const metadata: Metadata = {
  title: "Contact Us | Aadvik Asset Distribution Pvt Ltd",
  description:
    "Get in touch with Aadvik Asset Distribution Pvt Ltd. Request a callback or quote for mutual fund investments. Visit our offices in Kolkata or call us today.",
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>
      <MapSection />
    </>
  )
}
