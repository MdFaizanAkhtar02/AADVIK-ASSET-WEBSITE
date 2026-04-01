'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default function SWPCalculator() {
  const [investmentValue, setInvestmentValue] = useState(5000000)
  const [swpAmount, setSwpAmount] = useState(50000)
  const [duration, setDuration] = useState(10)
  const [returnRate, setReturnRate] = useState(8)
  const [result, setResult] = useState({ finalValue: 0, totalInterest: 0, totalWithdrawn: 0 })

  const calculateSWP = () => {
    const monthlyRate = returnRate / 100 / 12
    const months = duration * 12
    
    let balance = investmentValue
    let totalWithdrawn = 0
    let totalInterest = 0

    for (let month = 0; month < months; month++) {
      const interest = balance * monthlyRate
      totalInterest += interest
      balance += interest
      balance -= swpAmount
      totalWithdrawn += swpAmount

      if (balance < 0) {
        totalWithdrawn += balance
        balance = 0
        break
      }
    }

    setResult({
      finalValue: Math.round(Math.max(0, balance)),
      totalInterest: Math.round(totalInterest),
      totalWithdrawn: Math.round(totalWithdrawn),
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
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">SWP Calculator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Plan your Systematic Withdrawal Plan and calculate how long your investment will last with regular withdrawals.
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
                    Investment Value: ₹{investmentValue.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="500000"
                    max="100000000"
                    step="500000"
                    value={investmentValue}
                    onChange={(e) => setInvestmentValue(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>₹5L</span>
                    <span>₹10Cr</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Monthly Withdrawal: ₹{swpAmount.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="10000"
                    max="500000"
                    step="10000"
                    value={swpAmount}
                    onChange={(e) => setSwpAmount(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>₹10K</span>
                    <span>₹5L</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Duration: {duration} Years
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
                    max="15"
                    step="0.5"
                    value={returnRate}
                    onChange={(e) => setReturnRate(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>1%</span>
                    <span>15%</span>
                  </div>
                </div>

                <button
                  onClick={calculateSWP}
                  className="w-full py-3 px-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                >
                  Calculate
                </button>

                {result.finalValue >= 0 && (
                  <div className="mt-8 pt-8 border-t border-border space-y-4">
                    <div className="space-y-3">
                      <div className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Final Investment Value</p>
                        <p className="text-2xl font-bold text-foreground">₹{result.finalValue.toLocaleString()}</p>
                      </div>
                      <div className="bg-accent/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Total Interest Earned</p>
                        <p className="text-xl font-bold text-accent">₹{result.totalInterest.toLocaleString()}</p>
                      </div>
                      <div className="bg-primary/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Total Withdrawn</p>
                        <p className="text-xl font-bold text-primary">₹{result.totalWithdrawn.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 bg-muted/40 border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground">
                <strong>Disclaimer:</strong> These calculations are for illustration purposes only and do not represent actual returns.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
