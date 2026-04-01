"use client"

import { useEffect, useState } from "react"
import { TrendingUp, TrendingDown, Loader2, X, RefreshCw } from "lucide-react"
import { cn } from "@/lib/utils"
import { GoldCalculator } from "./gold-calculator"

interface GoldPrice {
  metal: string
  price: number
  change: number
  changePercent: number
  unit: string
}

export function GoldRatesWidget() {
  const [prices, setPrices] = useState<GoldPrice[]>([
    { metal: "GOLD 24K", price: 0, change: 0, changePercent: 0, unit: "₹/10g" },
    { metal: "GOLD (Per Gram)", price: 0, change: 0, changePercent: 0, unit: "₹/g" },
    { metal: "SILVER", price: 0, change: 0, changePercent: 0, unit: "₹/kg" },
  ])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [source, setSource] = useState<string>("loading")
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState<"rates" | "calculator">("rates")

  useEffect(() => {
    setMounted(true)
  }, [])

  const fetchGoldPrices = async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }
      
      // Fetch from our server-side API
      const response = await fetch('/api/gold-rates', {
        cache: 'no-store'
      })
      
      if (response.ok) {
        const data = await response.json()
        
        const gold24kChangePercent = data.gold24k > 0 && data.gold24kChange !== 0
          ? ((data.gold24kChange / (data.gold24k - data.gold24kChange)) * 100)
          : 0
        
        const silverChangePercent = data.silver > 0 && data.silverChange !== 0
          ? ((data.silverChange / (data.silver - data.silverChange)) * 100)
          : 0
        
        setPrices([
          { 
            metal: "GOLD 24K", 
            price: data.gold24k, 
            change: data.gold24kChange, 
            changePercent: gold24kChangePercent,
            unit: "₹/10gm"
          },
          { 
            metal: "GOLD (Per Gram)", 
            price: data.goldPerGram, 
            change: Math.round(data.gold24kChange / 10), 
            changePercent: gold24kChangePercent,
            unit: "₹/g"
          },
          { 
            metal: "SILVER 999", 
            price: data.silver, 
            change: data.silverChange, 
            changePercent: silverChangePercent,
            unit: "₹/kg"
          },
        ])
        
        setSource(data.source)
        setLastUpdate(new Date(data.lastUpdate))
      } else {
        throw new Error("API failed")
      }
    } catch (error) {
      console.log("[v0] Gold rates fetch error:", error)
      setSource("error")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchGoldPrices()
    // Refresh every 60 seconds
    const interval = setInterval(() => fetchGoldPrices(), 60000)
    return () => clearInterval(interval)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Collapsed Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={cn(
            "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-2xl",
            "bg-gradient-to-br from-slate-600/70 to-slate-700/70",
            "hover:from-slate-600/85 hover:to-slate-700/85",
            "shadow-lg hover:shadow-2xl hover:shadow-slate-600/30",
            "transition-all duration-300 hover:scale-105",
            "border border-slate-500/40 backdrop-blur-sm"
          )}
          aria-label="Open live rates"
        >
          <div className="flex items-center gap-1.5">
            <div className={cn(
              "w-2 h-2 rounded-full animate-pulse",
              source === "live" ? "bg-green-400" : "bg-cyan-400"
            )} />
            <span className="text-xs font-bold text-slate-100">
              {source === "live" ? "LIVE" : "RATES"}
            </span>
          </div>
          <span className="text-xs font-extrabold text-slate-100 leading-tight">GOLD</span>
          <span className="text-xs font-semibold text-slate-200 opacity-90">
            ₹{prices[0].price > 0 ? Math.round(prices[0].price).toLocaleString('en-IN').slice(0, 6) : '---'}
          </span>
        </button>
      )}

      {/* Expanded Widget */}
      {isOpen && (
        <div className={cn(
          "w-96 rounded-2xl overflow-hidden transition-all duration-300",
          "backdrop-blur-md border border-slate-500/40",
          "bg-white dark:bg-slate-900",
          "shadow-2xl shadow-slate-600/25 animate-in fade-in slide-in-from-bottom-4"
        )}>
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className={cn(
                    "w-3 h-3 rounded-full animate-pulse",
                    source === "live" ? "bg-green-500" : "bg-yellow-500"
                  )} />
                  <span className={cn(
                    "text-xs font-bold uppercase tracking-wider",
                    source === "live" ? "text-green-700 dark:text-green-400" : "text-yellow-700 dark:text-yellow-400"
                  )}>
                    {source === "live" ? "Live" : "Reference"}
                  </span>
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">Precious Metals</h3>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => fetchGoldPrices(true)}
                  disabled={refreshing}
                  className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors duration-200 disabled:opacity-50"
                  aria-label="Refresh data"
                >
                  <RefreshCw className={cn("h-4 w-4 text-slate-700 dark:text-slate-300", refreshing && "animate-spin")} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors duration-200"
                  aria-label="Close rates"
                >
                  <X className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-0 px-2 py-2 bg-slate-50 dark:bg-slate-800/50">
              <button
                onClick={() => setActiveTab("rates")}
                className={cn(
                  "flex-1 px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200",
                  activeTab === "rates"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:bg-slate-200 dark:hover:bg-slate-700"
                )}
              >
                Live Rates
              </button>
              <button
                onClick={() => setActiveTab("calculator")}
                className={cn(
                  "flex-1 px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200",
                  activeTab === "calculator"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:bg-slate-200 dark:hover:bg-slate-700"
                )}
              >
                Calculate Gold
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4 overflow-y-auto max-h-80">
            {/* Live Rates Tab */}
            {activeTab === "rates" && (
              <>
                {loading && (
                  <div className="flex flex-col items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
                    <p className="text-sm text-muted-foreground">Fetching live prices...</p>
                  </div>
                )}

                {!loading && prices.map((item) => (
                  <div key={item.metal} className="border-b border-slate-200 dark:border-slate-700 last:border-b-0 pb-4 last:pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{item.metal}</span>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">{item.unit}</span>
                      </div>
                      <div className={cn(
                        "flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold",
                        item.change >= 0 
                          ? "bg-green-100/50 dark:bg-green-950/30 text-green-700 dark:text-green-400" 
                          : "bg-red-100/50 dark:bg-red-950/30 text-red-700 dark:text-red-400"
                      )}>
                        {item.change >= 0 ? (
                          <>
                            <TrendingUp className="h-4 w-4" />
                            <span>+{Math.round(item.change)} ({Math.abs(item.changePercent).toFixed(2)}%)</span>
                          </>
                        ) : (
                          <>
                            <TrendingDown className="h-4 w-4" />
                            <span>{Math.round(item.change)} ({Math.abs(item.changePercent).toFixed(2)}%)</span>
                          </>
                        )}
                      </div>
                    </div>
                    <p className="text-3xl font-black text-slate-900 dark:text-slate-100">
                      ₹{Math.round(item.price).toLocaleString('en-IN')}
                    </p>
                  </div>
                ))}

                {/* Info Banner */}
                {!loading && (
                  <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 rounded-lg">
                    <p className="text-xs text-blue-700 dark:text-blue-400">
                      {source === "live" 
                        ? "Live rates from international markets. Actual prices may vary slightly."
                        : "Reference rates. Markets may be closed. For accurate prices, please contact us."}
                    </p>
                  </div>
                )}
              </>
            )}

            {/* Calculator Tab */}
            {activeTab === "calculator" && !loading && (
              <GoldCalculator 
                goldPerGram={Math.round(prices[1]?.price || 9250)}
                goldPer10g={prices[0]?.price || 92500}
                silverPerKg={prices[2]?.price || 108000}
              />
            )}

            {activeTab === "calculator" && loading && (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
                <p className="text-sm text-muted-foreground">Loading current rates...</p>
              </div>
            )}
          </div>

          {/* Footer */}
          {!loading && mounted && (
            <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-2">
                <span className="font-semibold">
                  Updated: {lastUpdate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </span>
                <span className={cn(
                  "font-bold text-xs px-2 py-1 rounded",
                  source === "live"
                    ? "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30"
                    : "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30"
                )}>
                  Auto-refresh 60s
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-500 italic">
                * Prices sourced from international commodity markets (COMEX).
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
