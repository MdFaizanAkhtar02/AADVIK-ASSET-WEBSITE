import { NextResponse } from "next/server"

// Revalidate every 60 seconds for fresh data
export const revalidate = 60

interface MarketIndex {
  name: string
  value: number
  change: number
  changePercent: number
}

export async function GET() {
  const indices: MarketIndex[] = []
  
  const symbols = [
    { symbol: "^BSESN", name: "SENSEX" },
    { symbol: "^NSEI", name: "NIFTY 50" },
    { symbol: "^NSEBANK", name: "BANK NIFTY" }
  ]

  try {
    // Fetch all symbols in parallel - server-side has no CORS issues
    const results = await Promise.all(
      symbols.map(async ({ symbol, name }) => {
        try {
          const response = await fetch(
            `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=1d`,
            {
              headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
              },
              next: { revalidate: 60 }
            }
          )

          if (!response.ok) {
            console.log(`[v0] Failed to fetch ${symbol}: ${response.status}`)
            return null
          }

          const data = await response.json()
          const result = data.chart?.result?.[0]
          const meta = result?.meta

          if (meta) {
            const currentPrice = meta.regularMarketPrice
            const previousClose = meta.previousClose || meta.chartPreviousClose
            const change = currentPrice - previousClose
            const changePercent = (change / previousClose) * 100

            return {
              name,
              value: Math.round(currentPrice * 100) / 100,
              change: Math.round(change * 100) / 100,
              changePercent: Math.round(changePercent * 100) / 100
            }
          }
        } catch (error) {
          console.log(`[v0] Error fetching ${symbol}:`, error)
        }
        return null
      })
    )

    // Filter successful results
    for (const result of results) {
      if (result) {
        indices.push(result)
      }
    }

    // If we got live data, return it
    if (indices.length > 0) {
      return NextResponse.json({
        indices,
        source: "live",
        lastUpdate: new Date().toISOString()
      })
    }

    // Fallback if all fetches failed
    throw new Error("All fetches failed")

  } catch (error) {
    console.error("[v0] Market indices API error:", error)
    
    // Return fallback data
    return NextResponse.json({
      indices: [
        { name: "SENSEX", value: 77414.92, change: 0, changePercent: 0 },
        { name: "NIFTY 50", value: 23519.35, change: 0, changePercent: 0 },
        { name: "BANK NIFTY", value: 51117.20, change: 0, changePercent: 0 }
      ],
      source: "fallback",
      lastUpdate: new Date().toISOString()
    })
  }
}
