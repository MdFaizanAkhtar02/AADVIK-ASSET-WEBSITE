'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default function LumpsumCalculator() {
  const [investAmount, setInvestAmount] = useState(500000)
  const [duration, setDuration] = useState(10)
  const [returnRate, setReturnRate] = useState(12)
  const [inflationRate, setInflationRate] = useState(6)
  const [result, setResult] = useState({ finalCorpus: 0, inflationAdjusted: 0 })

  const calculateLumpsum = () => {
    const finalCorpus = investAmount * Math.pow(1 + returnRate / 100, duration)
    const inflationAdjusted = finalCorpus / Math.pow(1 + inflationRate / 100, duration)

    setResult({
      finalCorpus: Math.round(finalCorpus),
      inflationAdjusted: Math.round(inflationAdjusted),
    })
  }

  return (
    <>
      <div className="pt-20 pb-12 bg-gradient-to-br from-background via-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <Link href="/calculators" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6">
            <ChevronLeft className="h-4 w-4" />
            Back to Calculators
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">Lumpsum Investment Calculator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Calculate your potential returns on a one-time lumpsum investment with compound growth.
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
                    Lumpsum Amount: ₹{investAmount.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="50000"
                    max="100000000"
                    step="50000"
                    value={investAmount}
                    onChange={(e) => setInvestAmount(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>₹50K</span>
                    <span>₹10Cr</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Investment Horizon: {duration} Years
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

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Rate of Return: {returnRate}%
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

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Inflation Rate: {inflationRate}%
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

                <button
                  onClick={calculateLumpsum}
                  className="w-full py-3 px-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                >
                  Calculate
                </button>

                {result.finalCorpus > 0 && (
                  <div className="mt-8 pt-8 border-t border-border space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Investment Amount</p>
                        <p className="text-2xl font-bold text-foreground">₹{investAmount.toLocaleString()}</p>
                      </div>
                      <div className="bg-primary/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Final Corpus</p>
                        <p className="text-2xl font-bold text-primary">₹{result.finalCorpus.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="bg-accent/10 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Inflation-Adjusted Value</p>
                      <p className="text-xl font-bold text-accent">₹{result.inflationAdjusted.toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 bg-muted/40 border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground">
                <strong>Disclaimer:</strong> These calculations are for illustration purposes and do not represent actual returns.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
