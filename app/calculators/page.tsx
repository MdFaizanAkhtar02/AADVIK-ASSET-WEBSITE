import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Financial Calculators | Aadvik Asset Distribution",
  description:
    "Use our free financial calculators to plan your investments. SIP Calculator, Lumpsum Calculator, Retirement Planning, and more.",
}

export default function CalculatorsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-br from-background via-primary/5 to-accent/5">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full bg-accent/10 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Financial Calculators
            </h1>
            <p className="text-lg text-muted-foreground">
              Plan your financial future with our comprehensive suite of investment calculators. Make informed decisions based on accurate projections.
            </p>
          </div>
        </div>
      </section>

      {/* Calculators Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* SIP Calculator */}
            <a
              href="/calculators/sip"
              className="group relative p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-3 group-hover:bg-primary/30 transition-colors">
                  <span className="text-xl">📊</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">SIP Calculator</h3>
                <p className="text-sm text-muted-foreground flex-grow">
                  Calculate future value of monthly SIP investments
                </p>
              </div>
            </a>

            {/* Goal SIP Calculator */}
            <a
              href="/calculators/goal-sip"
              className="group relative p-6 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-3 group-hover:bg-accent/30 transition-colors">
                  <span className="text-xl">🎯</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Goal SIP Calculator</h3>
                <p className="text-sm text-muted-foreground flex-grow">
                  Find monthly SIP needed to reach your goal
                </p>
              </div>
            </a>

            {/* Inflation Calculator */}
            <a
              href="/calculators/inflation"
              className="group relative p-6 rounded-xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-lg hover:shadow-secondary/10 hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-3 group-hover:bg-secondary/30 transition-colors">
                  <span className="text-xl">📈</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Inflation Calculator</h3>
                <p className="text-sm text-muted-foreground flex-grow">
                  Calculate inflation impact on your expenses
                </p>
              </div>
            </a>

            {/* Smart Goal Calculator */}
            <a
              href="/calculators/smart-goal"
              className="group relative p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/5 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-3 group-hover:bg-primary/30 transition-colors">
                  <span className="text-xl">💡</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Smart Goal Calculator</h3>
                <p className="text-sm text-muted-foreground flex-grow">
                  Plan with SIP or lumpsum considering existing investments
                </p>
              </div>
            </a>

            {/* Lumpsum Calculator */}
            <a
              href="/calculators/lumpsum"
              className="group relative p-6 rounded-xl bg-gradient-to-br from-accent/10 to-primary/5 border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-3 group-hover:bg-accent/30 transition-colors">
                  <span className="text-xl">💰</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Lumpsum Calculator</h3>
                <p className="text-sm text-muted-foreground flex-grow">
                  Calculate returns on one-time lumpsum investment
                </p>
              </div>
            </a>

            {/* Retirement Planning */}
            <a
              href="/calculators/retirement"
              className="group relative p-6 rounded-xl bg-gradient-to-br from-secondary/10 to-accent/5 border border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-lg hover:shadow-secondary/10 hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-3 group-hover:bg-secondary/30 transition-colors">
                  <span className="text-xl">🏖️</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Retirement Planning</h3>
                <p className="text-sm text-muted-foreground flex-grow">
                  Estimate retirement corpus and monthly savings needed
                </p>
              </div>
            </a>

            {/* Step-Up SIP Calculator */}
            <a
              href="/calculators/step-up-sip"
              className="group relative p-6 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/5 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-3 group-hover:bg-primary/30 transition-colors">
                  <span className="text-xl">📶</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Step-Up SIP</h3>
                <p className="text-sm text-muted-foreground flex-grow">
                  Calculate with annual SIP increment percentage
                </p>
              </div>
            </a>

            {/* SWP Calculator */}
            <a
              href="/calculators/swp"
              className="group relative p-6 rounded-xl bg-gradient-to-br from-accent/10 to-secondary/5 border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-3 group-hover:bg-accent/30 transition-colors">
                  <span className="text-xl">💳</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">SWP Calculator</h3>
                <p className="text-sm text-muted-foreground flex-grow">
                  Plan systematic withdrawal from investments
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
            Why Use Our Calculators?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 transition-colors">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Instant Results</h3>
              <p className="text-muted-foreground">Get accurate calculations instantly without manual work</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/30 transition-colors">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Accurate Planning</h3>
              <p className="text-muted-foreground">Make informed investment decisions with precise projections</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/30 transition-colors">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Goal Setting</h3>
              <p className="text-muted-foreground">Connect investments with specific financial goals</p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 transition-colors">
                <span className="text-2xl">💼</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Easy to Use</h3>
              <p className="text-muted-foreground">User-friendly interface accessible to everyone</p>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-muted/40 border border-border rounded-xl p-6">
            <h3 className="font-semibold text-foreground mb-2">Disclaimer</h3>
            <p className="text-sm text-muted-foreground">
              These calculators are for illustration purposes only and do not represent actual returns. Mutual Fund investments are subject to market risks. Please read all scheme related documents carefully before investing. Past performance may or may not be sustained in future and is not a guarantee of any future returns.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
