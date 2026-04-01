import type { Metadata } from "next"
import Link from "next/link"
import { Download, FileText, ExternalLink, User, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Forms & Documents | Aadvik Asset Distribution",
  description:
    "Download essential forms for mutual fund investments - Common Transaction Form, FATCA Declaration (Individuals), Individual KYC Form, and KYC forms for Non-Individuals. Aadvik Asset Distribution Pvt Ltd",
}

export default function FormsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance leading-tight">
                Forms & Documents
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed max-w-2xl mx-auto">
                Download all the necessary forms and documents required for your mutual fund investments with Aadvik Asset Distribution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Forms Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Form 1: Common Transaction Form */}
            <div className="group relative rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/15 bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 hover:border-primary/30">
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-all duration-300">
                    <FileText className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Common Transaction Form</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    For existing unit holders to manage additional purchases, redemptions, switches, and STP requests in mutual fund schemes.
                  </p>
                </div>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                    Additional purchases
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                    Redemptions & switches
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                    STP/SWP management
                  </p>
                </div>

                <div className="space-y-2">
                  <Button
                    asChild
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group/btn"
                  >
                    <a
                      href="/forms/common-transaction-form.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <Eye className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-300" />
                      View Form
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-primary/30 text-primary hover:bg-primary/10 transition-all duration-300 group/btn"
                  >
                    <a
                      href="/forms/common-transaction-form.pdf"
                      download="Common-Transaction-Form.pdf"
                      className="flex items-center justify-center gap-2"
                    >
                      <Download className="h-4 w-4 group-hover/btn:translate-y-0.5 transition-transform duration-300" />
                      Download Form
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Form 2: FATCA Individuals */}
            <div className="group relative rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/15 bg-gradient-to-br from-accent/5 to-secondary/5 border border-accent/10 hover:border-accent/30">
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex p-3 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-all duration-300">
                    <FileText className="h-6 w-6 text-accent group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">FATCA Declaration - Individuals</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Required declaration for tax compliance and CRS (Common Reporting Standard) purposes for individual investors.
                  </p>
                </div>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/60"></span>
                    Tax residency information
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/60"></span>
                    FATCA compliance
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/60"></span>
                    CRS declaration
                  </p>
                </div>

                <div className="space-y-2">
                  <Button
                    asChild
                    className="w-full bg-accent hover:bg-accent/90 text-foreground transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group/btn"
                  >
                    <a
                      href="/forms/fatca-individuals.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <Eye className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-300" />
                      View Form
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-accent/30 text-accent hover:bg-accent/10 transition-all duration-300 group/btn"
                  >
                    <a
                      href="/forms/fatca-individuals.pdf"
                      download="FATCA-Individuals.pdf"
                      className="flex items-center justify-center gap-2"
                    >
                      <Download className="h-4 w-4 group-hover/btn:translate-y-0.5 transition-transform duration-300" />
                      Download Form
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Form 3: Non-Individuals KYC */}
            <div className="group relative rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-secondary/15 bg-gradient-to-br from-secondary/5 to-primary/5 border border-secondary/10 hover:border-secondary/30">
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex p-3 rounded-xl bg-secondary/10 group-hover:bg-secondary/20 transition-all duration-300">
                    <FileText className="h-6 w-6 text-secondary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">KYC Form - Non-Individuals</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Know Your Customer documentation required for corporate entities, partnerships, trusts, and other non-individual investors.
                  </p>
                </div>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary/60"></span>
                    Entity verification
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary/60"></span>
                    Business documentation
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary/60"></span>
                    Authority verification
                  </p>
                </div>

                <div className="space-y-2">
                  <Button
                    asChild
                    className="w-full bg-secondary hover:bg-secondary/90 text-foreground transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20 group/btn"
                  >
                    <a
                      href="/forms/non-individuals-kyc.pdf"
                      download="Non-Individuals-KYC-Form.pdf"
                      className="flex items-center justify-center gap-2"
                    >
                      <Download className="h-4 w-4 group-hover/btn:translate-y-0.5 transition-transform duration-300" />
                      Download Form
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-secondary/30 text-secondary hover:bg-secondary/10 transition-all duration-300 group/btn"
                  >
                    <a
                      href="https://www.sbimf.com/kyc-procedure"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="h-4 w-4 group-hover/btn:translate-x-0.5 transition-transform duration-300" />
                      Complete KYC Online
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Form 4: Individual KYC Form */}
            <div className="group relative rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/15 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 border border-primary/10 hover:border-primary/30">
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-all duration-300">
                    <User className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Individual KYC Form</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Complete Know Your Customer form for individual investors. Required for new mutual fund investments and account opening.
                  </p>
                </div>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                    Identity verification
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                    Address proof
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                    PAN & Aadhaar details
                  </p>
                </div>

                <div className="space-y-2">
                  <Button
                    asChild
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group/btn"
                  >
                    <a
                      href="/forms/individuals-kyc.pdf"
                      download="Individuals-KYC-Form.pdf"
                      className="flex items-center justify-center gap-2"
                    >
                      <Download className="h-4 w-4 group-hover/btn:translate-y-0.5 transition-transform duration-300" />
                      Download Form
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-primary/30 text-primary hover:bg-primary/10 transition-all duration-300 group/btn"
                  >
                    <a
                      href="https://www.sbimf.com/kyc-procedure"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="h-4 w-4 group-hover/btn:translate-x-0.5 transition-transform duration-300" />
                      Complete KYC Online
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 rounded-3xl mx-4 md:mx-auto mb-16 md:mb-24 max-w-4xl">
        <div className="container mx-auto px-4">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Need Help?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our team is here to assist you with filling out these forms. Please contact us if you have any questions or need guidance on the documentation process.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
            >
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
