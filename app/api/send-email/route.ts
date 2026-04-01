import { NextRequest, NextResponse } from "next/server"

// This API route is kept as a fallback/logging endpoint
// Primary email sending is now handled client-side via EmailJS
// EmailJS Config: Service ID: aadvikassetdistributions, Template ID: template_11v5w7j

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Log the submission for debugging/auditing purposes
    console.log("[Email API] Form submission received:", {
      formType: body.formType,
      name: body.name || `${body.firstName} ${body.lastName}`,
      email: body.email,
      timestamp: new Date().toISOString(),
    })

    // Since EmailJS is now handling emails client-side,
    // this endpoint just acknowledges the request
    return NextResponse.json({ 
      success: true, 
      message: "Form submission logged. Email sent via EmailJS." 
    })

  } catch (error) {
    console.error("[Email API] Error:", error)
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    )
  }
}
