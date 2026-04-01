'use client'

export function FoundersSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <h2 className="text-3xl md:text-4xl font-sans font-medium text-foreground mb-4 tracking-tight">
            Our Leadership
          </h2>
          <p className="text-muted-foreground text-lg">
            Meet the visionaries behind Aadvik Asset Distribution
          </p>
        </div>

        {/* Founders Content */}
        <div className="space-y-12">
          {/* Founder 1 - Souvik */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            <div className="space-y-4 order-2 md:order-1">
              <h3 className="text-2xl font-bold text-foreground">Souvik Kumar</h3>
              <p className="text-primary font-semibold">Co-Founder & CEO</p>
              <p className="text-muted-foreground leading-relaxed">
                With over 15 years of experience in the financial services industry, Souvik founded Aadvik Asset Distribution with a mission to democratize wealth management and provide personalized investment solutions to every individual. His vision is to build a community of trusted financial advisors who genuinely care about their clients' financial well-being.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Souvik's expertise in market analysis, client relationship management, and business strategy has been instrumental in positioning Aadvik as a trusted name in financial advisory services.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-border/50">
                <div className="text-center">
                  <div className="text-6xl font-sans font-medium text-primary/30">SK</div>
                  <p className="text-muted-foreground text-sm mt-2">Souvik Kumar</p>
                </div>
              </div>
            </div>
          </div>

          {/* Separator */}
          <div className="border-t border-border/30 my-4"></div>

          {/* Founder 2 - Father */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Rajesh Kumar</h3>
              <p className="text-primary font-semibold">Founder & Investment Advisor</p>
              <p className="text-muted-foreground leading-relaxed">
                Rajesh Kumar, with decades of experience in the financial markets, provides the strategic backbone to Aadvik Asset Distribution. His deep understanding of market dynamics, investment instruments, and regulatory frameworks ensures that our partners receive accurate, timely guidance.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                His mentorship and wisdom have shaped Aadvik's philosophy: putting client interests first, maintaining transparency, and building long-term relationships based on trust and mutual growth. He actively mentors our partners and clients on wealth creation strategies.
              </p>
            </div>
            <div>
              <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-border/50">
                <div className="text-center">
                  <div className="text-6xl font-sans font-medium text-primary/30">RK</div>
                  <p className="text-muted-foreground text-sm mt-2">Rajesh Kumar</p>
                </div>
              </div>
            </div>
          </div>

          {/* Joint Vision */}
          <div className="mt-12 p-8 bg-card border border-primary/20 rounded-lg">
            <h4 className="text-xl font-bold text-foreground mb-4">Our Shared Vision</h4>
            <p className="text-muted-foreground leading-relaxed">
              Together, Souvik and Rajesh have created an environment where financial advisors thrive. Their combined expertise in modern wealth management and traditional investment wisdom creates a unique value proposition for our partners. They believe in building a sustainable business model where success is measured not just in numbers, but in the positive impact we create in our clients' lives and the strength of our partner network.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
