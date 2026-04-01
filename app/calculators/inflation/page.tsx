'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default function InflationCalculator() {
  const [currentAmount, setCurrentAmount] = useState(100000)
  const [inflationRate, setInflationRate] = useState(6)
  const [years, setYears] = useState(10)
  const [result, setResult] = useState({ futureValue: 0 })

  const calculateInflation = () => {
    const futureValue = currentAmount * Math.pow(1 + inflationRate / 100, years)
    setResult({ futureValue: Math.round(futureValue) })
  }

  const erosion = result.futureValue > 0 ? Math.round(result.futureValue - currentAmount) : 0

  return (
    <>
      <div className="pt-20 pb-12 bg-gradient-to-br from-background via-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <Link href="/calculators" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6">
            <ChevronLeft className="h-4 w-4" />
            Back to Calculators
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">Inflation Calculator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Calculate how inflation impacts your purchasing power and future expenses.
          </p>
        </div>
      </div>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Current Value: ₹{currentAmount.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="10000"
                    max="10000000"
                    step="10000"
                    value={currentAmount}
                    onChange={(e) => setCurrentAmount(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>₹10K</span>
                    <span>₹1Cr</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Annual Inflation Rate: {inflationRate}%
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="0.5"
                    value={inflationRate}
                    onChange={(e) => setInflationRate(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>1%</span>
                    <span>20%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Time Period: {years} Years
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="40"
                    step="1"
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>1 Year</span>
                    <span>40 Years</span>
                  </div>
                </div>

                <button
                  onClick={calculateInflation}
                  className="w-full py-3 px-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                >
                  Calculate
                </button>

                {result.futureValue > 0 && (
                  <div className="mt-8 pt-8 border-t border-border space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Current Value</p>
                        <p className="text-2xl font-bold text-foreground">₹{currentAmount.toLocaleString()}</p>
                      </div>
                      <div className="bg-primary/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Future Cost</p>
                        <p className="text-2xl font-bold text-primary">₹{result.futureValue.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="bg-destructive/10 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Inflation Impact</p>
                      <p className="text-xl font-bold text-destructive">+ ₹{erosion.toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 bg-muted/40 border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground">
                <strong>Note:</strong> This calculation shows how inflation erodes purchasing power over time. Higher inflation means your money can buy less in the future.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
