'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default function SIPCalculator() {
  const [sipAmount, setSipAmount] = useState(5000)
  const [duration, setDuration] = useState(10)
  const [returnRate, setReturnRate] = useState(12)
  const [result, setResult] = useState({ invested: 0, futureValue: 0 })

  const calculateSIP = () => {
    const monthlyRate = returnRate / 100 / 12
    const months = duration * 12
    
    const futureValue = sipAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate))
    const invested = sipAmount * months

    setResult({
      invested,
      futureValue: Math.round(futureValue),
    })
  }

  return (
    <>
      {/* Header */}
      <div className="pt-20 pb-12 bg-gradient-to-br from-background via-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <Link href="/calculators" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6">
            <ChevronLeft className="h-4 w-4" />
            Back to Calculators
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">SIP Calculator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Estimate the future value of your monthly Systematic Investment Plan (SIP) investments with regular contributions.
          </p>
        </div>
      </div>

      {/* Calculator */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
              <div className="space-y-8">
                {/* SIP Amount */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Monthly SIP Amount: ₹{sipAmount.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="500"
                    max="100000"
                    step="500"
                    value={sipAmount}
                    onChange={(e) => setSipAmount(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>₹500</span>
                    <span>₹100,000</span>
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Investment Duration: {duration} Years
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="40"
                    step="1"
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>1 Year</span>
                    <span>40 Years</span>
                  </div>
                </div>

                {/* Return Rate */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Expected Annual Return: {returnRate}%
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    step="0.5"
                    value={returnRate}
                    onChange={(e) => setReturnRate(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>1%</span>
                    <span>30%</span>
                  </div>
                </div>

                {/* Calculate Button */}
                <button
                  onClick={calculateSIP}
                  className="w-full py-3 px-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                >
                  Calculate
                </button>

                {/* Results */}
                {result.futureValue > 0 && (
                  <div className="mt-8 pt-8 border-t border-border space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Your Investment</p>
                        <p className="text-2xl font-bold text-foreground">₹{result.invested.toLocaleString()}</p>
                      </div>
                      <div className="bg-primary/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Future Value</p>
                        <p className="text-2xl font-bold text-primary">₹{result.futureValue.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="bg-accent/10 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Estimated Returns</p>
                      <p className="text-xl font-bold text-accent">₹{(result.futureValue - result.invested).toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-8 bg-muted/40 border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground">
                <strong>Disclaimer:</strong> These calculations are for illustration purposes only and do not represent actual returns. Mutual fund investments are subject to market risks.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
