"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function PercentageCalculator() {
  const [value, setValue] = useState("")
  const [percent, setPercent] = useState("")
  const [calcType, setCalcType] = useState("of")
  const [result, setResult] = useState<number | null>(null)

  const calculatePercentage = () => {
    if (!value || !percent) return

    const v = Number.parseFloat(value)
    const p = Number.parseFloat(percent)
    let res = 0

    switch (calcType) {
      case "of":
        res = (p / 100) * v
        break
      case "is":
        res = (v / p) * 100
        break
      case "change":
        res = ((v - p) / p) * 100
        break
    }

    setResult(Math.round(res * 100) / 100)
  }

  const reset = () => {
    setValue("")
    setPercent("")
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <label className="block text-sm font-medium">Calculation Type</label>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="of"
              checked={calcType === "of"}
              onChange={(e) => setCalcType(e.target.value)}
              className="w-4 h-4"
            />
            <span className="text-sm">What is X% of Y?</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="is"
              checked={calcType === "is"}
              onChange={(e) => setCalcType(e.target.value)}
              className="w-4 h-4"
            />
            <span className="text-sm">X is what % of Y?</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="change"
              checked={calcType === "change"}
              onChange={(e) => setCalcType(e.target.value)}
              className="w-4 h-4"
            />
            <span className="text-sm">% change from X to Y</span>
          </label>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">{calcType === "of" ? "Total Value (Y)" : "First Value (X)"}</label>
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter value"
          className="calculator-input"
          step="0.01"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">{calcType === "of" ? "Percentage (%)" : "Second Value (Y)"}</label>
        <input
          type="number"
          value={percent}
          onChange={(e) => setPercent(e.target.value)}
          placeholder="Enter value"
          className="calculator-input"
          step="0.01"
        />
      </div>

      <div className="flex gap-3">
        <Button
          onClick={calculatePercentage}
          className="flex-1 calculator-button bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Calculate
        </Button>
        <Button onClick={reset} variant="outline" className="flex-1 calculator-button bg-transparent">
          Reset
        </Button>
      </div>

      {result !== null && (
        <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 space-y-4">
          <div className="text-center space-y-2">
            <p className="text-sm text-foreground/60">Result</p>
            <p className="text-5xl font-bold gradient-text">{result}</p>
          </div>
        </div>
      )}
    </div>
  )
}
