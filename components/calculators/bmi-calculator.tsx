"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function BMICalculator() {
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [bmi, setBmi] = useState<number | null>(null)
  const [category, setCategory] = useState("")
  const [unit, setUnit] = useState<"metric" | "imperial">("metric")

  const calculateBMI = () => {
    if (!weight || !height) return

    let bmiValue: number
    if (unit === "metric") {
      bmiValue = Number.parseFloat(weight) / (Number.parseFloat(height) / 100) ** 2
    } else {
      bmiValue = (Number.parseFloat(weight) / Number.parseFloat(height) ** 2) * 703
    }

    setBmi(Math.round(bmiValue * 10) / 10)

    if (bmiValue < 18.5) setCategory("Underweight")
    else if (bmiValue < 25) setCategory("Normal Weight")
    else if (bmiValue < 30) setCategory("Overweight")
    else setCategory("Obese")
  }

  const reset = () => {
    setWeight("")
    setHeight("")
    setBmi(null)
    setCategory("")
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="metric"
              checked={unit === "metric"}
              onChange={(e) => {
                setUnit(e.target.value as "metric" | "imperial")
                reset()
              }}
              className="w-4 h-4"
            />
            <span className="text-sm">Metric (kg, cm)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="imperial"
              checked={unit === "imperial"}
              onChange={(e) => {
                setUnit(e.target.value as "metric" | "imperial")
                reset()
              }}
              className="w-4 h-4"
            />
            <span className="text-sm">Imperial (lbs, inches)</span>
          </label>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Weight ({unit === "metric" ? "kg" : "lbs"})</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter your weight"
          className="calculator-input"
          step="0.1"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Height ({unit === "metric" ? "cm" : "inches"})</label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="Enter your height"
          className="calculator-input"
          step="0.1"
        />
      </div>

      <div className="flex gap-3">
        <Button
          onClick={calculateBMI}
          className="flex-1 calculator-button bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Calculate BMI
        </Button>
        <Button onClick={reset} variant="outline" className="flex-1 calculator-button bg-transparent">
          Reset
        </Button>
      </div>

      {bmi !== null && (
        <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 space-y-4">
          <div className="text-center space-y-2">
            <p className="text-sm text-foreground/60">Your BMI</p>
            <p className="text-5xl font-bold gradient-text">{bmi}</p>
            <p className="text-lg font-semibold text-primary">{category}</p>
          </div>
          <div className="pt-4 border-t border-primary/20">
            <p className="text-xs text-foreground/60 text-center">
              BMI Categories: Underweight (&lt;18.5) | Normal (18.5-24.9) | Overweight (25-29.9) | Obese (≥30)
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
