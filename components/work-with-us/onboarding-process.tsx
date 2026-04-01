'use client'

import { CheckCircle2, FileText, Users, Zap } from 'lucide-react'

const steps = [
  {
    icon: FileText,
    number: "01",
    title: "Application & Review",
    description: "Submit your application with details about your background, experience, and business goals. Our team reviews and reaches out within 48 hours."
  },
  {
    icon: Users,
    number: "02",
    title: "Consultation Call",
    description: "Schedule a call with our partnership team to discuss expectations, answer questions, and explore alignment between your goals and our offerings."
  },
  {
    icon: CheckCircle2,
    number: "03",
    title: "Documentation & Compliance",
    description: "Complete required documentation, compliance forms, and regulatory requirements. We guide you through every step of the process."
  },
  {
    icon: Zap,
    number: "04",
    title: "Training & Onboarding",
    description: "Attend comprehensive training sessions, product workshops, and technology orientation to get you ready for a successful partnership."
  }
]

export function OnboardingProcess() {
  return (
    <section className="py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <h2 className="text-3xl md:text-4xl font-medium text-foreground mb-4" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em', fontWeight: 500 }}>
            Simple Onboarding Process
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get started with Aadvik in just 4 easy steps
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div 
                key={index}
                className="relative animate-in fade-in slide-in-from-bottom-8 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Timeline connector */}
                {index < steps.length - 1 && (
                  <div className="absolute left-6 top-20 w-0.5 h-12 bg-gradient-to-b from-primary to-primary/30 md:flex hidden"></div>
                )}
                
                <div className="flex gap-6">
                  {/* Step number with icon */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium font-sans text-lg">
                      {step.number}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 pb-6 pt-2">
                    <div className="p-6 rounded-lg border border-border/50 bg-background hover:border-primary/50 transition-all">
                      <div className="flex items-start gap-4">
                        <Icon className="h-6 w-6 text-primary shrink-0 mt-1" />
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                          <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-lg text-center">
          <p className="text-foreground font-semibold mb-2">Ready to start your journey?</p>
          <p className="text-muted-foreground">The entire process typically takes 2-3 weeks from application to full activation.</p>
        </div>
      </div>
    </section>
  )
}
