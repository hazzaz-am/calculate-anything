"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState("")
  const [discountPercent, setDiscountPercent] = useState("")
  const [result, setResult] = useState<{ discountAmount: number; finalPrice: number; savings: string } | null>(null)

  const calculateDiscount = () => {
    if (!originalPrice || !discountPercent) return

    const price = Number.parseFloat(originalPrice)
    const discount = Number.parseFloat(discountPercent)

    const discountAmount = (price * discount) / 100
    const finalPrice = price - discountAmount
    const savingsPercent = discount.toFixed(1)

    setResult({
      discountAmount: Math.round(discountAmount * 100) / 100,
      finalPrice: Math.round(finalPrice * 100) / 100,
      savings: savingsPercent,
    })
  }

  const reset = () => {
    setOriginalPrice("")
    setDiscountPercent("")
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-medium">Original Price</label>
        <input
          type="number"
          value={originalPrice}
          onChange={(e) => setOriginalPrice(e.target.value)}
          placeholder="Enter original price"
          className="calculator-input"
          step="0.01"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Discount (%)</label>
        <input
          type="number"
          value={discountPercent}
          onChange={(e) => setDiscountPercent(e.target.value)}
          placeholder="Enter discount percentage"
          className="calculator-input"
          step="0.01"
          min="0"
          max="100"
        />
      </div>

      <div className="flex gap-3">
        <Button
          onClick={calculateDiscount}
          className="flex-1 calculator-button bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Calculate Savings
        </Button>
        <Button onClick={reset} variant="outline" className="flex-1 calculator-button bg-transparent">
          Reset
        </Button>
      </div>

      {result && (
        <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center space-y-2">
              <p className="text-sm text-foreground/60">You Save</p>
              <p className="text-3xl font-bold gradient-text">{result.discountAmount.toFixed(2)}</p>
            </div>
            <div className="text-center space-y-2">
              <p className="text-sm text-foreground/60">Final Price</p>
              <p className="text-3xl font-bold gradient-text">{result.finalPrice.toFixed(2)}</p>
            </div>
          </div>
          <div className="pt-4 border-t border-primary/20 text-center">
            <p className="text-sm text-foreground/60">{result.savings}% off</p>
          </div>
        </div>
      )}
    </div>
  )
}
