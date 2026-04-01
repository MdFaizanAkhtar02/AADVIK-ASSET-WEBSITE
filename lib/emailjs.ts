import emailjs from "@emailjs/browser"

// EmailJS Configuration for Aadvik Asset Distribution
export const EMAILJS_CONFIG = {
  SERVICE_ID: "aadvikassetdistributions",
  TEMPLATE_ID: "template_11v5w7j",
  PUBLIC_KEY: "Z90apzWPXnyZnzkZf",
}

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY)

export interface EmailData {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

/**
 * Send email via EmailJS
 * @param data - Form data to send
 * @returns Promise with success/error status
 */
export async function sendEmail(data: EmailData): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      {
        name: data.name,
        email: data.email,
        phone: data.phone,
        service: data.service,
        message: data.message,
      }
    )

    if (response.status === 200) {
      return { success: true }
    }
    
    return { success: false, error: "Failed to send email" }
  } catch (error) {
    console.error("EmailJS error:", error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Failed to send email" 
    }
  }
}
