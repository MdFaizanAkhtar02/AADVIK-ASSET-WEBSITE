'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default function SmartGoalCalculator() {
  const [mode, setMode] = useState<'sip' | 'lumpsum'>('sip')
  const [targetAmount, setTargetAmount] = useState(1000000)
  const [duration, setDuration] = useState(10)
  const [readyInvest, setReadyInvest] = useState(100000)
  const [returnRate, setReturnRate] = useState(12)
  const [inflationRate, setInflationRate] = useState(6)
  const [result, setResult] = useState({ monthlyAmount: 0, futureValue: 0, remaining: 0 })

  const calculateSmartGoal = () => {
    const monthlyRate = returnRate / 100 / 12
    const months = duration * 12
    
    if (mode === 'sip') {
      // Calculate future value of existing investment
      const existingFutureValue = readyInvest * Math.pow(1 + returnRate / 100, duration)
      const remaining = Math.max(0, targetAmount - existingFutureValue)
      
      // Calculate required SIP
      const monthlyAmount = remaining > 0 ? remaining / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate)) : 0
      
      setResult({
        monthlyAmount: Math.round(monthlyAmount),
        futureValue: targetAmount,
        remaining: Math.round(remaining),
      })
    } else {
      // Calculate lumpsum needed
      const existingSIPFutureValue = readyInvest * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate))
      const remaining = Math.max(0, targetAmount - existingSIPFutureValue)
      
      setResult({
        monthlyAmount: Math.round(remaining),
        futureValue: targetAmount,
        remaining: Math.round(remaining),
      })
    }
  }

  return (
    <>
      <div className="pt-20 pb-12 bg-gradient-to-br from-background via-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <Link href="/calculators" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6">
            <ChevronLeft className="h-4 w-4" />
            Back to Calculators
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">Smart Goal Calculator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Plan your financial goals by calculating the SIP or lumpsum amount needed, considering existing investments.
          </p>
        </div>
      </div>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
              {/* Mode Selector */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setMode('sip')}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-300 ${
                    mode === 'sip'
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  SIP Mode
                </button>
                <button
                  onClick={() => setMode('lumpsum')}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-300 ${
                    mode === 'lumpsum'
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  Lumpsum Mode
                </button>
              </div>

              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Target Amount: ₹{targetAmount.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="100000"
                    max="50000000"
                    step="100000"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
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
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Already Ready to Invest: ₹{readyInvest.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10000000"
                    step="100000"
                    value={readyInvest}
                    onChange={(e) => setReadyInvest(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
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
                </div>

                <button
                  onClick={calculateSmartGoal}
                  className="w-full py-3 px-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                >
                  Calculate
                </button>

                {result.futureValue > 0 && (
                  <div className="mt-8 pt-8 border-t border-border space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-primary/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">
                          {mode === 'sip' ? 'Monthly SIP' : 'Lumpsum Needed'}
                        </p>
                        <p className="text-2xl font-bold text-primary">
                          ₹{result.monthlyAmount.toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Target Amount</p>
                        <p className="text-2xl font-bold text-foreground">₹{targetAmount.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 bg-muted/40 border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground">
                <strong>Disclaimer:</strong> These calculations are for illustration purposes only.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
