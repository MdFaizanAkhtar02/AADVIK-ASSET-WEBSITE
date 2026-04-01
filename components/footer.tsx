"use client"

import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

const servicesData = [
  {
    name: "Mutual Fund",
    description: "Diversified investment portfolios managed by professional fund managers. We offer equity, debt, hybrid, and sector-specific mutual fund schemes tailored to your risk profile and financial goals."
  },
  {
    name: "Fixed Instruments",
    description: "Secure, fixed-return investment options including Fixed Deposits, Corporate Bonds, Government Securities, and Capital Gain Bonds. Ideal for conservative investors seeking steady income."
  },
  {
    name: "National Pension System",
    description: "Government-backed retirement savings scheme with tax benefits under Section 80C and 80CCD. Build a substantial retirement corpus with flexible investment choices across equity and debt."
  },
  {
    name: "Financial Planning",
    description: "Comprehensive financial planning services covering goal-based investing, tax planning, insurance advisory, estate planning, and creating personalized wealth management strategies."
  },
  {
    name: "Investment Advisory",
    description: "Expert guidance on investment decisions based on thorough market research and analysis. We help you navigate market volatility and optimize your portfolio for maximum returns."
  },
]

export function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-900/95">
      {/* CTA Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-sans font-medium text-foreground tracking-tight">
              Request a Quote Today
            </h3>
            <p className="text-muted-foreground mt-1">
              Let us help you achieve your financial goals
            </p>
          </div>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5">
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden">
                <Image
                  src="/images/aadvik-logo.jpeg"
                  alt="Aadvik Asset Distribution"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <span className="text-base font-bold text-foreground" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
                Aadvik Asset Distribution Pvt Ltd
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted AMFI-authorized mutual fund distributor in Kolkata. Empowering your financial journey since establishment.
            </p>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                AMFI Authorized
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/about#services", label: "Our Services" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Our Services</h4>
            <ul className="space-y-2">
              {servicesData.map((service) => (
                <li key={service.name}>
                  <HoverCard openDelay={100} closeDelay={100}>
                    <HoverCardTrigger asChild>
                      <button className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 cursor-pointer text-left underline-offset-4 hover:underline">
                        {service.name}
                      </button>
                    </HoverCardTrigger>
                    <HoverCardContent className="w-80 p-4" side="right" align="start">
                      <div className="space-y-2">
                        <h5 className="font-semibold text-foreground">{service.name}</h5>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                        <Link 
                          href="/about#services" 
                          className="inline-flex text-xs text-primary hover:underline mt-2"
                        >
                          Learn more →
                        </Link>
                      </div>
                    </HoverCardContent>
                  </HoverCard>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-1 shrink-0" />
                <span className="text-sm text-muted-foreground">
                  H-350, Baishnabghata Patuli Township, Kolkata - 700094
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <div className="space-y-1">
                  <a href="tel:+919830060355" className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                    +91-9830060355
                  </a>
                  <a href="tel:+918617791715" className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                    +91-8617791715
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <div className="space-y-1">
                  <a href="mailto:reachus@aadvikasset.com" className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                    reachus@aadvikasset.com
                  </a>
                  <a href="mailto:amit.datta@aadvikasset.com" className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                    amit.datta@aadvikasset.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar - no border */}
      <div className="container mx-auto px-4 py-6">
        {/* Social Media Links - Centered row for visibility */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-6">
            <span className="text-sm text-muted-foreground mr-2">Follow Us:</span>
            <a
              href="https://www.linkedin.com/company/aadvikasset/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 p-2 rounded-full hover:bg-primary/10"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="https://www.facebook.com/aadvikasset/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 p-2 rounded-full hover:bg-primary/10"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6" />
            </a>
            <a
              href="https://www.instagram.com/aadvikassetdistribution/profilecard/?igsh=MWFnZTZ3M3JiMDlzbQ%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 p-2 rounded-full hover:bg-primary/10"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-muted-foreground">
            Mutual fund investments are subject to market risks. Please read all scheme related documents carefully before investing.
          </p>
          <Link href="/privacy" className="text-sm text-primary font-medium hover:text-primary/80 transition-colors duration-300 underline underline-offset-4">
            Privacy Policy
          </Link>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Aadvik Asset Distribution Pvt Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
