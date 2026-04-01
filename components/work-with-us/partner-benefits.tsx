'use client'

import { CheckCircle, TrendingUp, Award, Users, BookOpen, Zap } from 'lucide-react'

const benefits = [
  {
    icon: TrendingUp,
    title: "Revenue Growth",
    description: "Expand your income streams with competitive commissions and multiple investment product offerings."
  },
  {
    icon: Award,
    title: "Expert Support",
    description: "Access dedicated support team, regular training, and market insights to help you succeed."
  },
  {
    icon: Users,
    title: "Client Network",
    description: "Leverage our established reputation and client base to grow your advisory practice."
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description: "Regular workshops, webinars, and resources to keep you updated with market trends."
  },
  {
    icon: Zap,
    title: "Fast Onboarding",
    description: "Streamlined enrollment process to get you up and running quickly and efficiently."
  },
  {
    icon: CheckCircle,
    title: "Compliance Support",
    description: "Full compliance guidance and regulatory support throughout your partnership journey."
  }
]

export function PartnerBenefits() {
  return (
    <section id="benefits" className="py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <h2 className="text-3xl md:text-4xl font-medium text-foreground mb-4" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em', fontWeight: 500 }}>
            Partner Benefits
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover what makes partnering with Aadvik Asset Distribution a rewarding opportunity
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div 
                key={index} 
                className="p-6 rounded-lg border border-border/50 bg-background hover:border-primary/50 hover:bg-card/50 transition-all duration-300 group animate-in fade-in slide-in-from-bottom-8 duration-700"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
