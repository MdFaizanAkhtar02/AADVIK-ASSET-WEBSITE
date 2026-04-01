import { NextResponse } from "next/server"

// Revalidate every 60 seconds for fresh data
export const revalidate = 60

interface GoldRateData {
  gold24k: number
  goldPerGram: number
  gold22k: number
  silver: number
  gold24kChange: number
  gold22kChange: number
  silverChange: number
  lastUpdate: string
  source: string
}

export async function GET() {
  try {
    // Fetch gold price from Yahoo Finance (XAU/INR via gold futures)
    // GC=F is Gold Futures in USD, we'll convert to INR
    const [goldResponse, silverResponse, usdInrResponse] = await Promise.all([
      fetch(
        'https://query1.finance.yahoo.com/v8/finance/chart/GC=F?interval=1d&range=2d',
        {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
          next: { revalidate: 60 }
        }
      ),
      fetch(
        'https://query1.finance.yahoo.com/v8/finance/chart/SI=F?interval=1d&range=2d',
        {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
          next: { revalidate: 60 }
        }
      ),
      fetch(
        'https://query1.finance.yahoo.com/v8/finance/chart/USDINR=X?interval=1d&range=1d',
        {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
          next: { revalidate: 60 }
        }
      )
    ])

    if (goldResponse.ok && silverResponse.ok && usdInrResponse.ok) {
      const goldData = await goldResponse.json()
      const silverData = await silverResponse.json()
      const usdInrData = await usdInrResponse.json()

      const goldMeta = goldData.chart?.result?.[0]?.meta
      const silverMeta = silverData.chart?.result?.[0]?.meta
      const usdInrMeta = usdInrData.chart?.result?.[0]?.meta

      if (goldMeta && silverMeta && usdInrMeta) {
        // Gold is in USD per troy ounce (31.1035 grams)
        const goldUsdPerOz = goldMeta.regularMarketPrice
        const goldPrevUsdPerOz = goldMeta.previousClose || goldMeta.chartPreviousClose
        
        // Silver is in USD per troy ounce
        const silverUsdPerOz = silverMeta.regularMarketPrice
        const silverPrevUsdPerOz = silverMeta.previousClose || silverMeta.chartPreviousClose
        
        // USD to INR rate
        const usdInr = usdInrMeta.regularMarketPrice

        // Convert gold to INR per 10 grams
        // 1 troy ounce = 31.1035 grams
        const goldInrPerGram = (goldUsdPerOz / 31.1035) * usdInr
        const goldInrPer10g = goldInrPerGram * 10
        const goldPrevInrPer10g = (goldPrevUsdPerOz / 31.1035) * usdInr * 10
        
        // 22K gold is approximately 91.67% of 24K
        const gold22kPer10g = goldInrPer10g * 0.9167
        const gold22kPrevPer10g = goldPrevInrPer10g * 0.9167

        // Convert silver to INR per kg
        // 1 troy ounce = 31.1035 grams, so 1 kg = 32.1507 troy ounces
        const silverInrPerKg = silverUsdPerOz * 32.1507 * usdInr
        const silverPrevInrPerKg = silverPrevUsdPerOz * 32.1507 * usdInr

        const data: GoldRateData = {
          gold24k: Math.round(goldInrPer10g),
          goldPerGram: Math.round(goldInrPerGram),
          gold22k: Math.round(gold22kPer10g),
          silver: Math.round(silverInrPerKg),
          gold24kChange: Math.round(goldInrPer10g - goldPrevInrPer10g),
          gold22kChange: Math.round(gold22kPer10g - gold22kPrevPer10g),
          silverChange: Math.round(silverInrPerKg - silverPrevInrPerKg),
          lastUpdate: new Date().toISOString(),
          source: "live"
        }

        return NextResponse.json(data)
      }
    }

    throw new Error("Failed to fetch live data")

  } catch (error) {
    console.error("[v0] Gold rates API error:", error)
    
    // Return fallback prices - these should be updated periodically as a safety net
    return NextResponse.json({
      gold24k: 92500,
      goldPerGram: 9250,
      gold22k: 84800,
      silver: 108000,
      gold24kChange: 0,
      gold22kChange: 0,
      silverChange: 0,
      lastUpdate: new Date().toISOString(),
      source: "fallback"
    })
  }
}
