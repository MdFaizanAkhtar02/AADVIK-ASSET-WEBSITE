"use client"

import { useState } from "react"
import { ChevronDown, Shield, CheckCircle2, FileText, Download, File } from "lucide-react"
import { cn } from "@/lib/utils"

const kycSteps = [
  {
    title: "Proof of Identity",
    description: "Submit any one of the following: Passport, Driving License, Aadhaar, Voter's ID, NREGA Job Card, or NPR Letter"
  },
  {
    title: "Proof of Address",
    description: "Provide address verification through recent utility bills, bank statements, or government-issued documents (not more than 3 months old)"
  },
  {
    title: "Personal Information",
    description: "Verify your name as per Income Tax records, mobile number, and email ID for communication and updates"
  },
  {
    title: "Aadhaar Validation",
    description: "Address validation through Aadhaar (DigiLocker based, XML based, or via UIDAI) as per latest SEBI regulations"
  }
]

const kycFAQs = [
  {
    question: "What is KYC and why is it mandatory?",
    answer: "KYC (Know Your Customer) is a mandatory process for investing in mutual funds. It's a background check that verifies your identity and address to prevent fraud and money laundering. Under the Prevention of Money Laundering Act (PMLA), all financial intermediaries are required to perform Client Due Diligence through KYC."
  },
  {
    question: "When should I complete my KYC?",
    answer: "KYC must be completed at the time of starting your investment account. Existing investors should update their KYC details periodically as required by regulations to ensure their information remains current and accurate."
  },
  {
    question: "What documents do I need for KYC verification?",
    answer: "You need two main documents: Proof of Identity (Passport, Driving License, Aadhaar, Voter's ID, etc.) and Proof of Address (recent utility bill, bank statement, or similar documents not older than 3 months)."
  },
  {
    question: "What are the key KYC changes from April 1, 2024?",
    answer: "As per latest SEBI regulations, KYC now validates: Name as per Income Tax records, Address via Aadhaar (DigiLocker/XML/UIDAI), Mobile number, and Email ID. If any validation fails, your KYC status may change to 'Registered' or 'On-hold'."
  },
  {
    question: "What are the benefits of completing KYC?",
    answer: "KYC ensures your investments are safe, protects against identity theft, verifies legitimate fund sources, enables timely information delivery, and ensures all transactions are transparent and compliant with regulations."
  },
  {
    question: "What if I need help with my KYC?",
    answer: "You can contact CAMS KRA at toll-free number 18005726558 or email enq_kyc@camskra.com. Alternatively, reach out to Aadvik Asset Distribution for assistance with your KYC completion process."
  }
]

export function KYCSection() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            INVESTMENT REQUIREMENTS
          </div>
          <h2 className="text-3xl md:text-4xl font-medium text-foreground mb-4" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em', fontWeight: 500 }}>
            Complete Your KYC
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Know Your Customer (KYC) is a mandatory verification process required to invest in mutual funds. It's a simple process that takes just a few minutes.
          </p>
        </div>

        {/* Why KYC Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <Shield className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-bold text-foreground mb-2">Prevents Fraud</h3>
            <p className="text-sm text-muted-foreground">Verifies your identity and ensures investments are legitimate and not from illegal sources</p>
          </div>
          <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <CheckCircle2 className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-bold text-foreground mb-2">Protects You</h3>
            <p className="text-sm text-muted-foreground">Reduces risk of identity theft and ensures your investments are secure and compliant</p>
          </div>
          <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <FileText className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-bold text-foreground mb-2">Keeps You Updated</h3>
            <p className="text-sm text-muted-foreground">Updated KYC ensures you receive timely information and updates about your investments</p>
          </div>
        </div>

        {/* KYC Steps */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">What's Required for KYC</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {kycSteps.map((step, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">KYC FAQs</h3>
          
          {/* SEBI PDF Reference */}
          <div className="mb-8 p-6 rounded-xl border-2 border-primary/30 bg-gradient-to-r from-primary/10 to-secondary/10 flex items-start gap-4 hover:shadow-lg hover:border-primary/50 transition-all duration-300">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                <File className="h-6 w-6" />
              </div>
            </div>
            <div className="flex-grow">
              <h4 className="font-bold text-foreground mb-1">SEBI Guidelines on KYC</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Review the official SEBI FAQ document on KYC norms for the securities market. This comprehensive guide covers all regulatory requirements and best practices for KYC compliance.
              </p>
              <a
                href="https://www.sbimf.com/docs/default-source/pdf/sebi-faqs-on-kyc-norms-for-the-securities-market-may-2024.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-300"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {kycFAQs.map((faq, index) => (
              <div
                key={index}
                className="border border-border/50 rounded-lg overflow-hidden transition-all duration-300 hover:border-primary/30 bg-card/50 backdrop-blur-sm"
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full px-6 py-4 flex items-start justify-between gap-4 hover:bg-primary/5 transition-colors duration-200"
                >
                  <span className="text-left font-semibold text-foreground text-sm md:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 text-primary flex-shrink-0 transition-transform duration-300 mt-0.5",
                      expandedFAQ === index && "rotate-180"
                    )}
                  />
                </button>

                {expandedFAQ === index && (
                  <div className="px-6 py-4 border-t border-border/30 bg-primary/5 animate-in fade-in slide-in-from-top-2 duration-300">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 p-8 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 to-secondary/10 text-center">
          <h3 className="text-xl font-bold text-foreground mb-3">Ready to Start Your Investment Journey?</h3>
          <p className="text-muted-foreground mb-6">Complete your KYC in just a few minutes and get ready to invest in mutual funds with Aadvik Asset Distribution.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.sbimf.com/kyc-procedure"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-300"
            >
              Complete KYC Now
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
