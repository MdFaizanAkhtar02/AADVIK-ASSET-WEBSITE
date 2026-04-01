"use client"

import { useState } from "react"
import { Calculator } from "lucide-react"
import { cn } from "@/lib/utils"

interface GoldCalculatorProps {
  goldPerGram: number
  goldPer10g: number
  silverPerKg: number
}

export function GoldCalculator({ goldPerGram, goldPer10g, silverPerKg }: GoldCalculatorProps) {
  const [quantity, setQuantity] = useState<string>("1")
  const [unit, setUnit] = useState<"gram" | "10g" | "kg">("gram")
  const [metalType, setMetalType] = useState<"gold" | "silver">("gold")

  const calculateValue = () => {
    const qty = parseFloat(quantity) || 0
    
    if (metalType === "gold") {
      if (unit === "gram") {
        return Math.round(qty * goldPerGram)
      } else if (unit === "10g") {
        return Math.round(qty * goldPer10g)
      } else {
        return Math.round((qty * 1000) * goldPerGram)
      }
    } else {
      if (unit === "gram") {
        return Math.round(qty * (silverPerKg / 1000))
      } else if (unit === "10g") {
        return Math.round(qty * 10 * (silverPerKg / 1000))
      } else {
        return Math.round(qty * silverPerKg)
      }
    }
  }

  const totalValue = calculateValue()

  return (
    <div className="w-full rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <Calculator className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Calculate Your Gold Value</h3>
      </div>

      {/* Metal Type Selection */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          onClick={() => setMetalType("gold")}
          className={cn(
            "px-4 py-2 rounded-lg font-medium transition-all duration-200",
            metalType === "gold"
              ? "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border border-yellow-500/30"
              : "bg-muted hover:bg-muted/80 text-muted-foreground"
          )}
        >
          Gold
        </button>
        <button
          onClick={() => setMetalType("silver")}
          className={cn(
            "px-4 py-2 rounded-lg font-medium transition-all duration-200",
            metalType === "silver"
              ? "bg-slate-400/20 text-slate-700 dark:text-slate-300 border border-slate-400/30"
              : "bg-muted hover:bg-muted/80 text-muted-foreground"
          )}
        >
          Silver
        </button>
      </div>

      {/* Quantity Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-2">Enter Quantity</label>
        <div className="flex gap-2">
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Enter amount"
            className="flex-1 px-3 py-2 rounded-lg border border-border/50 bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            min="0"
            step="0.1"
          />
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value as "gram" | "10g" | "kg")}
            className="px-3 py-2 rounded-lg border border-border/50 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="gram">Grams</option>
            <option value="10g">10g Tola</option>
            <option value="kg">KG</option>
          </select>
        </div>
      </div>

      {/* Unit Price Display */}
      <div className="mb-6 p-3 rounded-lg bg-muted/50">
        <p className="text-xs text-muted-foreground mb-1">Current Rate</p>
        <p className="text-lg font-semibold text-foreground">
          {metalType === "gold"
            ? unit === "gram"
              ? `₹${goldPerGram.toLocaleString('en-IN')} per gram`
              : unit === "10g"
              ? `₹${goldPer10g.toLocaleString('en-IN')} per 10g`
              : `₹${Math.round(goldPerGram * 1000).toLocaleString('en-IN')} per kg`
            : unit === "gram"
            ? `₹${Math.round(silverPerKg / 1000).toLocaleString('en-IN')} per gram`
            : unit === "10g"
            ? `₹${Math.round((silverPerKg / 1000) * 10).toLocaleString('en-IN')} per 10g`
            : `₹${silverPerKg.toLocaleString('en-IN')} per kg`}
        </p>
      </div>

      {/* Total Calculation */}
      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
        <p className="text-sm text-muted-foreground mb-2">
          {quantity} {unit === "gram" ? "g" : unit === "10g" ? "× 10g" : "kg"} of{" "}
          {metalType === "gold" ? "Gold 24K" : "Silver 999"} = 
        </p>
        <p className="text-2xl font-bold text-primary">
          ₹{totalValue.toLocaleString('en-IN')}
        </p>
      </div>

      <p className="text-xs text-muted-foreground mt-4 text-center">
        * Calculations are approximate and based on live market rates
      </p>
    </div>
  )
}
