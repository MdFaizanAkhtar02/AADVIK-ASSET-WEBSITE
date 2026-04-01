"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { sendEmail } from "@/lib/emailjs"

export function MFDForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    countryCode: "+91",
    fullAddress: "",
    city: "",
    district: "",
    pincode: "",
    experience: [] as string[],
    consent: false,
  })

  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleExperienceChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.includes(value)
        ? prev.experience.filter(e => e !== value)
        : [...prev.experience, value]
    }))
  }

  const handleConsent = (checked: boolean) => {
    setFormData(prev => ({ ...prev, consent: checked }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus("idle")

    try {
      // Build a comprehensive message with all form data
      const message = `
=== MFD Registration Details ===
Name: ${formData.firstName} ${formData.lastName}
Phone: ${formData.countryCode} ${formData.phone}

=== Address ===
Full Address: ${formData.fullAddress}
City: ${formData.city}
District: ${formData.district}
Pincode: ${formData.pincode}

=== Experience ===
Financial Products Experience: ${formData.experience.length > 0 ? formData.experience.join(", ") : "Not specified"}

Submitted: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
      `.trim()

      const result = await sendEmail({
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: `${formData.countryCode} ${formData.phone}`,
        service: "MFD Registration - Start MFD Journey",
        message,
      })

      if (result.success) {
        setStatus("success")
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          countryCode: "+91",
          fullAddress: "",
          city: "",
          district: "",
          pincode: "",
          experience: [],
          consent: false,
        })
      } else {
        console.error("Form submission error:", result.error)
        setStatus("error")
      }
    } catch (error) {
      console.error("Form error:", error)
      setStatus("error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Status Messages */}
      {status === "success" && (
        <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/40 flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-green-900 dark:text-green-200">Registration Submitted!</p>
            <p className="text-sm text-green-800 dark:text-green-300 mt-1">
              Thank you for your interest. Our team will contact you soon with next steps.
            </p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-red-900 dark:text-red-200">Submission Failed</p>
            <p className="text-sm text-red-800 dark:text-red-300 mt-1">
              Please check your details and try again, or call us directly.
            </p>
          </div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Row */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              First Name <span className="text-primary">*</span>
            </label>
            <Input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Your first name"
              required
              className="h-11"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Last Name <span className="text-primary">*</span>
            </label>
            <Input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Your last name"
              required
              className="h-11"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Email <span className="text-primary">*</span>
          </label>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
            className="h-11"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Phone <span className="text-primary">*</span>
          </label>
          <div className="flex gap-2">
            <select
              name="countryCode"
              value={formData.countryCode}
              onChange={handleChange}
              className="w-24 h-11 px-3 rounded-lg border border-input bg-background text-foreground"
            >
              <option value="+91">+91 (IN)</option>
              <option value="+1">+1 (US/CA)</option>
              <option value="+44">+44 (UK)</option>
              <option value="+61">+61 (AU)</option>
            </select>
            <Input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10 digit number"
              required
              className="h-11 flex-1"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            Full Address <span className="text-primary">*</span>
          </label>
          <Input
            type="text"
            name="fullAddress"
            value={formData.fullAddress}
            onChange={handleChange}
            placeholder="Street address"
            required
            className="h-11"
          />
        </div>

        {/* City, District, Pincode */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              City <span className="text-primary">*</span>
            </label>
            <Input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              required
              className="h-11"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              District <span className="text-primary">*</span>
            </label>
            <Input
              type="text"
              name="district"
              value={formData.district}
              onChange={handleChange}
              placeholder="District"
              required
              className="h-11"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Pincode <span className="text-primary">*</span>
            </label>
            <Input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              placeholder="Postal code"
              required
              className="h-11"
            />
          </div>
        </div>

        {/* Experience */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">
            Experience in Selling Financial Products <span className="text-primary">*</span>
          </label>
          <div className="space-y-2">
            {["Mutual Fund", "Insurance", "Banking"].map((exp) => (
              <label key={exp} className="flex items-center gap-3 cursor-pointer group">
                <Checkbox
                  checked={formData.experience.includes(exp)}
                  onCheckedChange={() => handleExperienceChange(exp)}
                  className="w-5 h-5"
                />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">{exp}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Consent */}
        <label className="flex items-start gap-3 cursor-pointer group">
          <Checkbox
            checked={formData.consent}
            onCheckedChange={handleConsent}
            className="w-5 h-5 mt-1"
            required
          />
          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
            I provide my consent to be contacted via email, mobile, and other modes of communication regarding my MFD registration.
          </span>
        </label>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-all duration-300"
        >
          {loading ? "Submitting..." : "Start My MFD Journey"}
        </Button>

        {/* Info */}
        <p className="text-xs text-muted-foreground text-center">
          By submitting this form, you agree to our terms and conditions. We respect your privacy.
        </p>
      </form>
    </div>
  )
}
