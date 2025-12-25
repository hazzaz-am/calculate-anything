"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface EMIResult {
  monthlyEMI: number
  totalAmount: number
  totalInterest: number
}

export default function EMICalculator() {
  const [principal, setPrincipal] = useState("")
  const [rate, setRate] = useState("")
  const [months, setMonths] = useState("")
  const [result, setResult] = useState<EMIResult | null>(null)

  const calculateEMI = () => {
    if (!principal || !rate || !months) return

    const p = Number.parseFloat(principal)
    const r = Number.parseFloat(rate) / 12 / 100
    const n = Number.parseFloat(months)

    if (r === 0) {
      const monthlyEMI = p / n
      setResult({
        monthlyEMI: Math.round(monthlyEMI * 100) / 100,
        totalAmount: p,
        totalInterest: 0,
      })
      return
    }

    const monthlyEMI = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const totalAmount = monthlyEMI * n
    const totalInterest = totalAmount - p

    setResult({
      monthlyEMI: Math.round(monthlyEMI * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
    })
  }

  const reset = () => {
    setPrincipal("")
    setRate("")
    setMonths("")
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-medium">Loan Amount (₹)</label>
        <input
          type="number"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
          placeholder="Enter principal amount"
          className="calculator-input"
          step="1000"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Annual Interest Rate (%)</label>
        <input
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          placeholder="Enter interest rate"
          className="calculator-input"
          step="0.01"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Loan Duration (Months)</label>
        <input
          type="number"
          value={months}
          onChange={(e) => setMonths(e.target.value)}
          placeholder="Enter number of months"
          className="calculator-input"
          step="1"
        />
      </div>

      <div className="flex gap-3">
        <Button
          onClick={calculateEMI}
          className="flex-1 calculator-button bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Calculate EMI
        </Button>
        <Button onClick={reset} variant="outline" className="flex-1 calculator-button bg-transparent">
          Reset
        </Button>
      </div>

      {result !== null && (
        <div className="mt-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 space-y-2">
              <p className="text-sm text-foreground/60">Monthly EMI</p>
              <p className="text-3xl font-bold text-primary">₹{result.monthlyEMI.toLocaleString()}</p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 space-y-2">
              <p className="text-sm text-foreground/60">Total Amount</p>
              <p className="text-3xl font-bold text-primary">₹{result.totalAmount.toLocaleString()}</p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 space-y-2">
              <p className="text-sm text-foreground/60">Total Interest</p>
              <p className="text-3xl font-bold text-accent">₹{result.totalInterest.toLocaleString()}</p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 space-y-2">
            <p className="text-sm font-semibold">Summary</p>
            <p className="text-xs text-foreground/60">
              You will pay <span className="font-semibold text-primary">₹{result.monthlyEMI.toLocaleString()}</span> per
              month for <span className="font-semibold">{months} months</span>, totaling{" "}
              <span className="font-semibold text-primary">₹{result.totalAmount.toLocaleString()}</span> with an
              interest of <span className="font-semibold text-accent">₹{result.totalInterest.toLocaleString()}</span>.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
