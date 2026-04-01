import React from "react"
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { GoldRatesWidget } from '@/components/gold-rates-widget'
import { WhatsAppWidget } from '@/components/whatsapp-widget'
import { MarketIndicesWidget } from '@/components/market-indices-widget'
import { Watermark } from '@/components/watermark'

const playfair = Playfair_Display({ subsets: ["latin"], weight: ['600', '700'], variable: '--font-playfair' })
const inter = Inter({ subsets: ["latin"], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Aadvik Asset Distribution Pvt Ltd | #1 Mutual Fund Distributor in Kolkata',
  description: 'Welcome to Aadvik Asset Distribution Pvt Ltd – your trusted AMFI-authorized mutual fund distributor. Empowering your financial journey with expert guidance and personalized investment solutions in Kolkata.',
  keywords: 'mutual fund distributor, AMFI authorized, Kolkata, investment, financial advisor, NPS, fixed instruments',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0B1A3E' },
    { media: '(prefers-color-scheme: dark)', color: '#89CFF0' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          storageKey="aadvik-theme"
        >
          <Watermark />
          <Navbar />
          <main>{children}</main>
          <GoldRatesWidget />
          <MarketIndicesWidget />
          <WhatsAppWidget />
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
