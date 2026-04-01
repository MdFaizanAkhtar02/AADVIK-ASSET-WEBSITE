"use client"

import { useEffect, useState } from "react"
import { TrendingUp, TrendingDown, Loader2, X, BarChart3, RefreshCw } from "lucide-react"
import { cn } from "@/lib/utils"

interface MarketIndex {
  name: string
  value: number
  change: number
  changePercent: number
}

export function MarketIndicesWidget() {
  const [indices, setIndices] = useState<MarketIndex[]>([
    { name: "SENSEX", value: 0, change: 0, changePercent: 0 },
    { name: "NIFTY 50", value: 0, change: 0, changePercent: 0 },
    { name: "BANK NIFTY", value: 0, change: 0, changePercent: 0 },
  ])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [source, setSource] = useState<string>("loading")
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const fetchMarketData = async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }

      // Fetch from our server-side API (no CORS issues)
      const response = await fetch('/api/market-indices', {
        cache: 'no-store'
      })

      if (response.ok) {
        const data = await response.json()
        setIndices(data.indices)
        setSource(data.source)
        setLastUpdate(new Date(data.lastUpdate))
      } else {
        throw new Error("API failed")
      }
    } catch (error) {
      console.log("[v0] Market fetch error:", error)
      setSource("error")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchMarketData()
    // Refresh every 60 seconds
    const interval = setInterval(() => fetchMarketData(), 60000)
    return () => clearInterval(interval)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed bottom-6 right-24 z-50">
      {/* Collapsed Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={cn(
            "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-2xl",
            "bg-gradient-to-br from-blue-600/70 to-indigo-700/70",
            "hover:from-blue-600/85 hover:to-indigo-700/85",
            "shadow-lg hover:shadow-2xl hover:shadow-blue-600/30",
            "transition-all duration-300 hover:scale-105",
            "border border-blue-500/40 backdrop-blur-sm"
          )}
          aria-label="Open market indices"
        >
          <div className="flex items-center gap-1.5">
            <div className={cn(
              "w-2 h-2 rounded-full animate-pulse",
              source === "live" ? "bg-green-400" : "bg-yellow-400"
            )} />
            <span className="text-xs font-bold text-white">
              {source === "live" ? "LIVE" : "MARKET"}
            </span>
          </div>
          <span className="text-xs font-extrabold text-white leading-tight">INDICES</span>
          <span className="text-xs font-semibold text-blue-100 opacity-90">
            {indices[1].value > 0 ? Math.round(indices[1].value).toLocaleString('en-IN') : '---'}
          </span>
        </button>
      )}

      {/* Expanded Widget */}
      {isOpen && (
        <div className={cn(
          "w-80 rounded-2xl overflow-hidden transition-all duration-300",
          "backdrop-blur-md border border-blue-500/40",
          "bg-white dark:bg-slate-900",
          "shadow-2xl shadow-blue-600/25 animate-in fade-in slide-in-from-bottom-4"
        )}>
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-blue-600 to-indigo-700">
            <div className="flex items-center gap-3">
              <BarChart3 className="h-5 w-5 text-white" />
              <div>
                <h3 className="text-base font-bold text-white">Market Indices</h3>
                <div className="flex items-center gap-1.5">
                  <div className={cn(
                    "w-2 h-2 rounded-full animate-pulse",
                    source === "live" ? "bg-green-400" : "bg-yellow-400"
                  )} />
                  <span className="text-xs text-blue-100">
                    {source === "live" ? "Live from NSE/BSE" : "Reference Values"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => fetchMarketData(true)}
                disabled={refreshing}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200 disabled:opacity-50"
                aria-label="Refresh data"
              >
                <RefreshCw className={cn("h-4 w-4 text-white", refreshing && "animate-spin")} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200"
                aria-label="Close indices"
              >
                <X className="h-5 w-5 text-white" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            {loading && (
              <div className="flex flex-col items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-2" />
                <p className="text-sm text-muted-foreground">Fetching live market data...</p>
              </div>
            )}

            {!loading && indices.map((index) => (
              <div 
                key={index.name} 
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    {index.name}
                  </span>
                  <div className={cn(
                    "flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold",
                    index.change >= 0 
                      ? "bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400" 
                      : "bg-red-100 dark:bg-red-950/30 text-red-700 dark:text-red-400"
                  )}>
                    {index.change >= 0 ? (
                      <TrendingUp className="h-3.5 w-3.5" />
                    ) : (
                      <TrendingDown className="h-3.5 w-3.5" />
                    )}
                    <span>{index.changePercent >= 0 ? '+' : ''}{index.changePercent.toFixed(2)}%</span>
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-black text-slate-900 dark:text-slate-100">
                    {index.value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                  </span>
                  <span className={cn(
                    "text-sm font-semibold",
                    index.change >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                  )}>
                    {index.change >= 0 ? '+' : ''}{index.change.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}

            {source === "fallback" && !loading && (
              <p className="text-xs text-muted-foreground text-center py-2 bg-amber-50 dark:bg-amber-950/20 rounded-lg px-3">
                Market may be closed. Showing last available values.
              </p>
            )}
          </div>

          {/* Footer */}
          {!loading && mounted && (
            <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span className="font-medium">
                  Updated: {lastUpdate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </span>
                <span className={cn(
                  "font-semibold text-xs px-2 py-1 rounded",
                  source === "live" 
                    ? "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30"
                    : "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30"
                )}>
                  Auto-refresh 60s
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
