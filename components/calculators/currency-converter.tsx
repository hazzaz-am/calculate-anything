"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

const DEFAULT_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.5,
  INR: 83.12,
  AUD: 1.53,
  CAD: 1.36,
  CHF: 0.88,
  CNY: 7.24,
  SEK: 10.5,
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("")
  const [fromCurrency, setFromCurrency] = useState("USD")
  const [toCurrency, setToCurrency] = useState("INR")
  const [result, setResult] = useState<number | null>(null)

  const currencies = Object.keys(DEFAULT_RATES).sort()

  const convert = () => {
    if (!amount) return

    const fromRate = DEFAULT_RATES[fromCurrency]
    const toRate = DEFAULT_RATES[toCurrency]
    const converted = (Number.parseFloat(amount) / fromRate) * toRate

    setResult(Math.round(converted * 100) / 100)
  }

  const reset = () => {
    setAmount("")
    setResult(null)
  }

  const swap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    if (result !== null) {
      setAmount(result.toString())
      setResult(null)
    }
  }

  useEffect(() => {
    if (amount) {
      const fromRate = DEFAULT_RATES[fromCurrency]
      const toRate = DEFAULT_RATES[toCurrency]
      const converted = (Number.parseFloat(amount) / fromRate) * toRate
      setResult(Math.round(converted * 100) / 100)
    }
  }, [fromCurrency, toCurrency])

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-medium">Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          className="calculator-input"
          step="0.01"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium">From</label>
          <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} className="calculator-input">
            {currencies.map((curr) => (
              <option key={curr} value={curr}>
                {curr}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">To</label>
          <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} className="calculator-input">
            {currencies.map((curr) => (
              <option key={curr} value={curr}>
                {curr}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={convert}
          className="flex-1 calculator-button bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Convert
        </Button>
        <Button
          onClick={swap}
          variant="outline"
          className="calculator-button px-4 bg-transparent"
          title="Swap currencies"
        >
          ⇅
        </Button>
        <Button onClick={reset} variant="outline" className="flex-1 calculator-button bg-transparent">
          Reset
        </Button>
      </div>

      {result !== null && amount && (
        <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 space-y-4">
          <div className="text-center space-y-2">
            <p className="text-sm text-foreground/60">
              {amount} {fromCurrency} equals
            </p>
            <p className="text-4xl font-bold gradient-text">
              {result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-lg font-semibold text-primary">{toCurrency}</p>
          </div>
          <div className="pt-4 border-t border-primary/20">
            <p className="text-xs text-foreground/60 text-center">
              Exchange rates are approximate and for reference only
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
