'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState(30)
  const [retirementAge, setRetirementAge] = useState(60)
  const [lifeExpectancy, setLifeExpectancy] = useState(85)
  const [monthlyRequired, setMonthlyRequired] = useState(50000)
  const [inflationRate, setInflationRate] = useState(6)
  const [preReturnRate, setPreReturnRate] = useState(12)
  const [postReturnRate, setPostReturnRate] = useState(8)
  const [existingFund, setExistingFund] = useState(0)
  const [result, setResult] = useState({ requiredCorpus: 0, monthlySavings: 0, annualIncome: 0 })

  const calculateRetirement = () => {
    const yearsInRetirement = lifeExpectancy - retirementAge
    const yearsToRetirement = retirementAge - currentAge
    
    // Calculate required monthly income at retirement considering inflation
    const monthlyAtRetirement = monthlyRequired * Math.pow(1 + inflationRate / 100, yearsToRetirement)
    const annualIncome = monthlyAtRetirement * 12
    
    // Calculate required corpus
    const monthlyRate = postReturnRate / 100 / 12
    const months = yearsInRetirement * 12
    const requiredCorpus = annualIncome * 12 / (monthlyRate * 12) * (1 - Math.pow(1 + monthlyRate, -months))
    
    // Calculate future value of existing fund
    const existingFutureValue = existingFund * Math.pow(1 + preReturnRate / 100, yearsToRetirement)
    const shortfall = Math.max(0, requiredCorpus - existingFutureValue)
    
    // Calculate monthly savings needed
    const preMonthlyRate = preReturnRate / 100 / 12
    const preMonths = yearsToRetirement * 12
    const monthlySavings = shortfall / (((Math.pow(1 + preMonthlyRate, preMonths) - 1) / preMonthlyRate) * (1 + preMonthlyRate))

    setResult({
      requiredCorpus: Math.round(requiredCorpus),
      monthlySavings: Math.round(monthlySavings),
      annualIncome: Math.round(annualIncome),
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
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">Retirement Planning Calculator</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Estimate your retirement corpus and plan your monthly savings to achieve your retirement goals.
          </p>
        </div>
      </div>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Current Age: {currentAge}
                    </label>
                    <input
                      type="range"
                      min="20"
                      max="60"
                      value={currentAge}
                      onChange={(e) => setCurrentAge(Number(e.target.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Retirement Age: {retirementAge}
                    </label>
                    <input
                      type="range"
                      min={currentAge + 1}
                      max="75"
                      value={retirementAge}
                      onChange={(e) => setRetirementAge(Number(e.target.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Life Expectancy: {lifeExpectancy}
                    </label>
                    <input
                      type="range"
                      min={retirementAge + 1}
                      max="100"
                      value={lifeExpectancy}
                      onChange={(e) => setLifeExpectancy(Number(e.target.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Monthly Required: ₹{monthlyRequired.toLocaleString()}
                    </label>
                    <input
                      type="range"
                      min="10000"
                      max="500000"
                      step="10000"
                      value={monthlyRequired}
                      onChange={(e) => setMonthlyRequired(Number(e.target.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Inflation Rate: {inflationRate}%
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    step="0.5"
                    value={inflationRate}
                    onChange={(e) => setInflationRate(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Pre-Retirement Return: {preReturnRate}%
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      step="0.5"
                      value={preReturnRate}
                      onChange={(e) => setPreReturnRate(Number(e.target.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Post-Retirement Return: {postReturnRate}%
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="15"
                      step="0.5"
                      value={postReturnRate}
                      onChange={(e) => setPostReturnRate(Number(e.target.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Existing Retirement Fund: ₹{existingFund.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10000000"
                    step="100000"
                    value={existingFund}
                    onChange={(e) => setExistingFund(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>

                <button
                  onClick={calculateRetirement}
                  className="w-full py-3 px-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]"
                >
                  Calculate
                </button>

                {result.requiredCorpus > 0 && (
                  <div className="mt-8 pt-8 border-t border-border space-y-4">
                    <div className="space-y-3">
                      <div className="bg-primary/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Total Corpus Required</p>
                        <p className="text-2xl font-bold text-primary">₹{result.requiredCorpus.toLocaleString()}</p>
                      </div>
                      <div className="bg-accent/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Annual Income Required</p>
                        <p className="text-xl font-bold text-accent">₹{result.annualIncome.toLocaleString()}</p>
                      </div>
                      <div className="bg-secondary/10 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Monthly Savings Required</p>
                        <p className="text-xl font-bold text-secondary">₹{result.monthlySavings.toLocaleString()}</p>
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
