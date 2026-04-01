export function MFDHero() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="space-y-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
          {/* Badge */}
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
            START YOUR JOURNEY
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium text-foreground leading-tight" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em', fontWeight: 500 }}>
            Become a Mutual Fund Distributor
          </h1>

          {/* Subheading */}
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Take the first step towards building a successful career in financial distribution. Complete this form to register with Aadvik Asset Distribution and unlock unlimited opportunities.
          </p>
        </div>
      </div>
    </section>
  )
}
