'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default function StepUpSIPCalculator() {
  const [monthlyAmount, setMonthlyAmount] = useState(10000)
  const [stepUpRate, setStepUpRate] = useState(10)
  const [returnRate, setReturnRate] = useState(12)
  const [duration, setDuration] = useState(10)
  const [result, setResult] = useState({ investedAmount: 0, estimatedReturns: 0, totalWithStepUp: 0, totalWithoutStepUp: 0, difference: 0 })

  const calculateStepUpSIP = () => {
    const monthlyRate = returnRate / 100 / 12
    const months = duration * 12
    const annualStepUpRate = stepUpRate / 100

    let totalWithStepUp = 0
    let totalInvested = 0

    // Calculate with step-up
    for (let month = 1; month <= months; month++) {
      const year = Math.floor((month - 1) / 12)
      const monthlyInvestment = monthlyAmount * Math.pow(1 + annualStepUpRate, year)
      const futureMonths = months - month
      totalWithStepUp += monthlyInvestment * Math.pow(1 + monthlyRate, futureMonths)
      totalInvested += monthlyInvestment
    }

    // Calculate without step-up (regular SIP)
    const totalWithoutStepUp = monthlyAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate))

    const estimatedReturns = totalWithStepUp - totalInvested
    const difference = totalWithStepUp - totalWithoutStepUp

    setResult({
      investedAmount: Math.round(totalInvested),
      estimatedReturns: Math.round(estimatedReturns),
      totalWithStepUp: Math.round(totalWithStepUp),
      totalWithoutStepUp: Math.round(totalWithoutStepUp),
      difference: Math.round(difference),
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
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">Step-Up SIP Calculator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Calculate the power of increasing your SIP contributions annually to combat inflation and maximize returns.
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
                    Monthly Investment: ₹{monthlyAmount.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="1000"
                    max="100000"
                    step="1000"
                    value={monthlyAmount}
                    onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>₹1K</span>
                    <span>₹100K</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Annual Step-Up: {stepUpRate}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="1"
                    value={stepUpRate}
                    onChange={(e) => setStepUpRate(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>0%</span>
                    <span>20%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Expected Return Rate: {returnRate}%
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
                    Time Period: {duration} Years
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

                <button
                  onClick={calculateStepUpSIP}
                  className="w-full py-3 px-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                >
                  Calculate
                </button>

                {result.totalWithStepUp > 0 && (
                  <div className="mt-8 pt-8 border-t border-border space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Invested Amount</p>
                        <p className="text-2xl font-bold text-foreground">₹{result.investedAmount.toLocaleString()}</p>
                      </div>
                      <div className="bg-accent/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Estimated Returns</p>
                        <p className="text-2xl font-bold text-accent">₹{result.estimatedReturns.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="bg-primary/10 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Total Value (with Step-Up)</p>
                      <p className="text-2xl font-bold text-primary">₹{result.totalWithStepUp.toLocaleString()}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-muted/30 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Without Step-Up</p>
                        <p className="text-lg font-bold text-foreground">₹{result.totalWithoutStepUp.toLocaleString()}</p>
                      </div>
                      <div className="bg-secondary/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Extra Benefit</p>
                        <p className="text-lg font-bold text-secondary">₹{result.difference.toLocaleString()}</p>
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
