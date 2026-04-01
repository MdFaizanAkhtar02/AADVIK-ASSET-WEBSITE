"use client"

import React from "react"
import { useState } from "react"
import { useInView } from "react-intersection-observer"
import { Send, Loader2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { sendEmail } from "@/lib/emailjs"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    const phone = formData.get("phone") as string
    const email = formData.get("email") as string
    const message = formData.get("message") as string

    try {
      const result = await sendEmail({
        name,
        email,
        phone,
        service: "Quote Request - Contact Page",
        message: message || "No additional message provided.",
      })

      if (result.success) {
        setIsSubmitted(true)
        e.currentTarget.reset()
        setTimeout(() => setIsSubmitted(false), 5000)
      } else {
        setError(result.error || "Failed to send. Please try again.")
      }
    } catch (err) {
      console.error("Form error:", err)
      setError("Failed to send. Please try again or call us directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700",
        inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
      )}
    >
      <div className="rounded-2xl p-8 transition-all duration-500">
        <div className="mb-8">
          <h2 className="text-2xl font-sans font-medium text-foreground mb-2 tracking-tight">
            Request a Quote Today
          </h2>
          <p className="text-muted-foreground">
            Let us help you achieve your financial goals. Fill out the form below and our team will get back to you shortly.
          </p>
        </div>

        {isSubmitted ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Thank You!</h3>
            <p className="text-muted-foreground">
              We have received your request. Our team will contact you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 text-red-800 dark:text-red-300 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Enter your full name"
                required
                className="transition-all duration-300 focus:shadow-md focus:shadow-primary/10"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                required
                className="transition-all duration-300 focus:shadow-md focus:shadow-primary/10"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className="transition-all duration-300 focus:shadow-md focus:shadow-primary/10"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message (Optional)</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell us about your investment goals..."
                rows={4}
                className="resize-none transition-all duration-300 focus:shadow-md focus:shadow-primary/10"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  Request a Quote Today
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              By submitting this form, you agree to our privacy policy and terms of service.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
