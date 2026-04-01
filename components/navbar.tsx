"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About & Services" },
  { href: "/calculators", label: "Calculators" },
  { href: "/forms", label: "Forms" },
  { href: "/contact", label: "Contact" },
  { href: "/work-with-us", label: "Work With Us" },
  { href: "/blog", label: "Blog" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  // Close mobile menu when pathname changes
  React.useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/95 backdrop-blur-xl shadow-lg shadow-primary/5"
          : "bg-transparent"
      )}
    >
      <nav className="w-full py-3 px-0">
        <div className="flex items-center justify-between gap-0">
          {/* Logo - Stuck to left */}
          <Link href="/" className="flex items-center gap-2 group shrink-0 pl-4 md:pl-6">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden transition-transform duration-300 group-hover:scale-105 bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Image
                src="/images/aadvik-logo.jpeg"
                alt="Aadvik Asset Distribution"
                fill
                className="object-cover"
                sizes="40px"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <span className="text-base lg:text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
                Aadvik Asset Distribution Pvt Ltd
              </span>
            </div>
          </Link>

          {/* Nav Links - Takes up middle space */}
          <div className="hidden md:flex items-center gap-2 lg:gap-6 flex-1 justify-center px-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm font-medium transition-colors duration-300 hover:text-primary py-1 whitespace-nowrap",
                  pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground",
                  "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300",
                  pathname === link.href ? "after:w-full" : "after:w-0 hover:after:w-full"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side buttons - Stuck to right */}
          <div className="flex items-center gap-1 md:gap-2 shrink-0 pr-4 md:pr-6">
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full hover:bg-primary/10 transition-colors duration-300"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </Button>
            )}

            <Button asChild variant="outline" className="hidden sm:flex text-primary border-primary hover:bg-primary/10 transition-all duration-300 text-xs md:text-sm px-2 md:px-3 py-1 md:py-2 h-auto">
              <a href="https://aadvikasset.investwell.app/app/#/login" target="_blank" rel="noopener noreferrer">
                Login
              </a>
            </Button>

            <Button asChild className="hidden sm:flex bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 text-xs md:text-sm px-2 md:px-3 py-1 md:py-2 h-auto">
              <Link href="/contact">Request a Quote Today</Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-background/95 backdrop-blur-xl rounded-xl p-4 space-y-2 shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300",
                  pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild variant="outline" className="w-full text-primary border-primary hover:bg-primary/10 transition-all duration-300">
              <a href="https://aadvikasset.investwell.app/app/#/login" target="_blank" rel="noopener noreferrer">
                Login
              </a>
            </Button>
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/contact">
                Request a Quote Today
              </Link>
            </Button>
          </div>
        </div>
      </nav>
    </header>
  )
}
