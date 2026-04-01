'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default function GoalSIPCalculator() {
  const [goalAmount, setGoalAmount] = useState(1000000)
  const [duration, setDuration] = useState(10)
  const [returnRate, setReturnRate] = useState(12)
  const [result, setResult] = useState({ monthlyAmount: 0, totalInvestment: 0 })

  const calculateGoalSIP = () => {
    const monthlyRate = returnRate / 100 / 12
    const months = duration * 12
    
    const monthlyAmount = goalAmount / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate))
    const totalInvestment = monthlyAmount * months

    setResult({
      monthlyAmount: Math.round(monthlyAmount),
      totalInvestment: Math.round(totalInvestment),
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
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">Goal SIP Calculator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Determine the monthly SIP amount needed to reach your financial goal within your desired timeframe.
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
                    Goal Amount: ₹{goalAmount.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="100000"
                    max="50000000"
                    step="100000"
                    value={goalAmount}
                    onChange={(e) => setGoalAmount(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>₹1L</span>
                    <span>₹5Cr</span>
                  </div>
                </div>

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

                <button
                  onClick={calculateGoalSIP}
                  className="w-full py-3 px-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                >
                  Calculate
                </button>

                {result.monthlyAmount > 0 && (
                  <div className="mt-8 pt-8 border-t border-border space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-primary/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Monthly SIP Amount</p>
                        <p className="text-2xl font-bold text-primary">₹{result.monthlyAmount.toLocaleString()}</p>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Total Investment</p>
                        <p className="text-2xl font-bold text-foreground">₹{result.totalInvestment.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="bg-accent/10 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">Goal Amount</p>
                      <p className="text-xl font-bold text-accent">₹{goalAmount.toLocaleString()}</p>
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
