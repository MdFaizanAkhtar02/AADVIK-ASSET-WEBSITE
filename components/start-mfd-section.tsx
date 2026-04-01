"use client"

import { useState } from "react"
import { Zap, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MutualFundBusinessForm } from "./mutual-fund-business-form"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "What are the pre-requisites for becoming a Mutual Fund Distributor?",
    answer: "There are a few essential procedures in India to become a Mutual Fund Distributor: Attend Aadvik Asset Distribution Pvt. Ltd.'s training sessions, Pass your NISM exam Series VA: Mutual Fund Distribution Certification, Get the ARN certification, and Empanel with Aadvik Asset and start your MFD journey."
  },
  {
    question: "Who can join the Mutual Fund Industry?",
    answer: "There is no specified educational requirement according to Association of Mutual Funds of India (AMFI). Anyone interested in finances and having basic knowledge of financial markets can join the Mutual fund industry."
  },
  {
    question: "What is NISM Series VA Exam?",
    answer: "The NISM VA exam, officially called the NISM Series V-A: Mutual Fund Distributors Certification Examination, is a mandatory certification required for individuals who want to become registered Mutual Fund Distributors (MFDs) in India and this exam evaluates understanding Mutual Funds, their structure and specified regulations."
  },
  {
    question: "How can Aadvik Asset help me pass the NISM series VA exam?",
    answer: "Aadvik Asset offers free training sessions on the NISM V-A exam. The training sessions consists of thorough study guides, online training modules, and practice sets to assist you in clearing the NISM Series V-A exam. NISM registration link: https://www.nism.ac.in/mutual-fund-distributors/"
  },
  {
    question: "How to Proceed for NISM Series VA Exam?",
    answer: "To sign up for the Mutual Fund Distributor NISM VA exam: Create an account on the NISM website by visiting there, Fill out the registration form with the appropriate personal and educational information, Choose a suitable exam day and location, then pay the exam price online."
  },
  {
    question: "How many times can anyone appear for NISM Series VA?",
    answer: "You are allowed as many attempts as you prefer, but each try will need payment of the exam fees of Rs.1500."
  },
  {
    question: "What is ARN in Mutual Fund?",
    answer: "The ARN represents the 'AMFI Registration Number.' It is a unique identifying number given to people or organizations operating as mutual fund distributors by the Association of Mutual Funds in India (AMFI). Anyone involved in the marketing or distribution of mutual fund products in India is required to have an ARN."
  },
  {
    question: "What is the fee structure for becoming a MFD?",
    answer: "Training Sessions – Free, Exam Fees – Rs. 1500, ARN Application – Rs. 3540"
  },
  {
    question: "What are the services offered by Aadvik Asset Distribution Pvt. Ltd. to Mutual Fund Distributor?",
    answer: "Aadvik Asset Distribution Pvt. Ltd. provides its mutual fund distributors with multiple investment products, multiple online platforms (Dedicated Web Portal, Optimity App for Investors, Optimity Advisor App), research and analysis, marketing tools & training, technical support and compliance, and a dedicated relationship manager."
  },
  {
    question: "What factors influences Mutual Fund Distributor's income?",
    answer: "The MFD basically gets trail income based on the amount of sales a mutual fund distributor makes (Personal AUM of the MFD), the kind of mutual funds they distribute, and the commission structure all have an impact on their revenue."
  }
]

export function StartMFDSection() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(0)

  return (
    <>
      <section className="py-20 md:py-28 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center space-y-6 mb-12">
            <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                LAUNCH YOUR MFD CAREER
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-foreground leading-tight" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em', fontWeight: 500 }}>
              I Want to Start My Mutual Fund Business
            </h2>

            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Take the first step towards a rewarding career in financial services. Join our network of successful mutual fund distributors and grow your business with Aadvik Asset Distribution.
            </p>
          </div>

          {/* FAQ Section */}
          <div className="space-y-4 mb-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-medium text-foreground mb-2" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.01em', fontWeight: 500 }}>
                Frequently Asked Questions
              </h3>
              <p className="text-muted-foreground">Everything you need to know about becoming a Mutual Fund Distributor</p>
            </div>

            {faqs.map((faq, index) => (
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

          {/* CTA Button */}
          <div className="text-center">
            <Button
              onClick={() => setIsFormOpen(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-base rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1"
            >
              Apply Now
              <Zap className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Modal Form */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border/50 bg-background">
              <h3 className="text-2xl font-bold text-foreground">Start Your MFD Journey</h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors duration-200"
                aria-label="Close form"
              >
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>

            {/* Form Content */}
            <div className="p-6">
              <MutualFundBusinessForm />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
