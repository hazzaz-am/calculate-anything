"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("")
  const [rate, setRate] = useState("")
  const [time, setTime] = useState("")
  const [frequency, setFrequency] = useState("annual")
  const [result, setResult] = useState<{ amount: number; interest: number } | null>(null)

  const calculateCompound = () => {
    if (!principal || !rate || !time) return

    const p = Number.parseFloat(principal)
    const r = Number.parseFloat(rate) / 100
    const t = Number.parseFloat(time)
    let n = 1

    switch (frequency) {
      case "semi-annual":
        n = 2
        break
      case "quarterly":
        n = 4
        break
      case "monthly":
        n = 12
        break
      case "daily":
        n = 365
        break
    }

    const amount = p * Math.pow(1 + r / n, n * t)
    const interest = amount - p

    setResult({
      amount: Math.round(amount * 100) / 100,
      interest: Math.round(interest * 100) / 100,
    })
  }

  const reset = () => {
    setPrincipal("")
    setRate("")
    setTime("")
    setFrequency("annual")
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-medium">Principal Amount</label>
        <input
          type="number"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
          placeholder="Enter principal amount"
          className="calculator-input"
          step="0.01"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Annual Interest Rate (%)</label>
        <input
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          placeholder="Enter annual interest rate"
          className="calculator-input"
          step="0.01"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Time (Years)</label>
        <input
          type="number"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          placeholder="Enter time period"
          className="calculator-input"
          step="0.01"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Compounding Frequency</label>
        <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className="calculator-input w-full">
          <option value="annual">Annually</option>
          <option value="semi-annual">Semi-annually</option>
          <option value="quarterly">Quarterly</option>
          <option value="monthly">Monthly</option>
          <option value="daily">Daily</option>
        </select>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={calculateCompound}
          className="flex-1 calculator-button bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Calculate
        </Button>
        <Button onClick={reset} variant="outline" className="flex-1 calculator-button bg-transparent">
          Reset
        </Button>
      </div>

      {result && (
        <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center space-y-2">
              <p className="text-sm text-foreground/60">Interest Earned</p>
              <p className="text-3xl font-bold gradient-text">{result.interest.toFixed(2)}</p>
            </div>
            <div className="text-center space-y-2">
              <p className="text-sm text-foreground/60">Total Amount</p>
              <p className="text-3xl font-bold gradient-text">{result.amount.toFixed(2)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
