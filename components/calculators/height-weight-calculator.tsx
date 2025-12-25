"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function HeightWeightCalculator() {
  const [heightValue, setHeightValue] = useState("")
  const [heightFrom, setHeightFrom] = useState("cm")
  const [weightValue, setWeightValue] = useState("")
  const [weightFrom, setWeightFrom] = useState("kg")
  const [results, setResults] = useState<{
    height: Record<string, number>
    weight: Record<string, number>
  } | null>(null)

  const convertHeight = (value: number, from: string): Record<string, number> => {
    let mm = 0
    if (from === "cm") mm = value * 10
    else if (from === "m") mm = value * 1000
    else if (from === "mm") mm = value
    else if (from === "inch") mm = value * 25.4
    else if (from === "ft") mm = value * 304.8

    return {
      mm: mm,
      cm: mm / 10,
      m: mm / 1000,
      inch: mm / 25.4,
      ft: mm / 304.8,
    }
  }

  const convertWeight = (value: number, from: string): Record<string, number> => {
    let grams = 0
    if (from === "kg") grams = value * 1000
    else if (from === "g") grams = value
    else if (from === "mg") grams = value / 1000
    else if (from === "lb") grams = value * 453.592
    else if (from === "oz") grams = value * 28.3495

    return {
      mg: grams * 1000,
      g: grams,
      kg: grams / 1000,
      lb: grams / 453.592,
      oz: grams / 28.3495,
    }
  }

  const convert = () => {
    if (!heightValue && !weightValue) return

    const newResults = { height: {}, weight: {} }

    if (heightValue) {
      newResults.height = convertHeight(Number.parseFloat(heightValue), heightFrom)
    }

    if (weightValue) {
      newResults.weight = convertWeight(Number.parseFloat(weightValue), weightFrom)
    }

    setResults(newResults as any)
  }

  const reset = () => {
    setHeightValue("")
    setWeightValue("")
    setResults(null)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="font-semibold">Height Conversion</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2">
            <label className="block text-sm font-medium">Height Value</label>
            <input
              type="number"
              value={heightValue}
              onChange={(e) => setHeightValue(e.target.value)}
              placeholder="Enter height"
              className="calculator-input"
              step="0.01"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Unit</label>
            <select value={heightFrom} onChange={(e) => setHeightFrom(e.target.value)} className="calculator-input">
              <option value="cm">Centimeter (cm)</option>
              <option value="m">Meter (m)</option>
              <option value="mm">Millimeter (mm)</option>
              <option value="inch">Inch (in)</option>
              <option value="ft">Feet (ft)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold">Weight Conversion</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2">
            <label className="block text-sm font-medium">Weight Value</label>
            <input
              type="number"
              value={weightValue}
              onChange={(e) => setWeightValue(e.target.value)}
              placeholder="Enter weight"
              className="calculator-input"
              step="0.01"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Unit</label>
            <select value={weightFrom} onChange={(e) => setWeightFrom(e.target.value)} className="calculator-input">
              <option value="kg">Kilogram (kg)</option>
              <option value="g">Gram (g)</option>
              <option value="mg">Milligram (mg)</option>
              <option value="lb">Pound (lb)</option>
              <option value="oz">Ounce (oz)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={convert}
          className="flex-1 calculator-button bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Convert
        </Button>
        <Button onClick={reset} variant="outline" className="flex-1 calculator-button bg-transparent">
          Reset
        </Button>
      </div>

      {results !== null && (
        <div className="mt-8 space-y-6">
          {Object.keys(results.height).length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-foreground/60">Height Conversions:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.entries(results.height).map(([unit, value]) => (
                  <div
                    key={unit}
                    className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
                  >
                    <p className="text-xs text-foreground/60 mb-1 uppercase">{unit}</p>
                    <p className="text-lg font-bold text-primary">
                      {value.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 3 })}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {Object.keys(results.weight).length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-foreground/60">Weight Conversions:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.entries(results.weight).map(([unit, value]) => (
                  <div
                    key={unit}
                    className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
                  >
                    <p className="text-xs text-foreground/60 mb-1 uppercase">{unit}</p>
                    <p className="text-lg font-bold text-primary">
                      {value.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 3 })}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
