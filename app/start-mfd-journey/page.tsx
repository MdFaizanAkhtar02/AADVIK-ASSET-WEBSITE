import type { Metadata } from "next"
import { MFDForm } from "@/components/start-mfd/mfd-form"
import { MFDHero } from "@/components/start-mfd/mfd-hero"

export const metadata: Metadata = {
  title: "Start Your MFD Journey - Aadvik Asset Distribution",
  description:
    "Begin your journey as a Mutual Fund Distributor with Aadvik Asset Distribution. Fill out our registration form to get started today.",
}

export default function StartMFDPage() {
  return (
    <>
      <MFDHero />
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-2xl">
          <MFDForm />
        </div>
      </section>
    </>
  )
}
