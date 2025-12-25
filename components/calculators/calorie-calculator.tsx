"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function CalorieCalculator() {
  const [age, setAge] = useState("")
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [gender, setGender] = useState("male")
  const [activity, setActivity] = useState("sedentary")
  const [result, setResult] = useState<{ bmr: number; tdee: number } | null>(null)

  const calculateCalories = () => {
    if (!age || !weight || !height) return

    const w = Number.parseFloat(weight)
    const h = Number.parseFloat(height)
    const a = Number.parseFloat(age)

    let bmr = 0
    if (gender === "male") {
      bmr = 88.362 + 13.397 * w + 4.799 * h - 5.677 * a
    } else {
      bmr = 447.593 + 9.247 * w + 3.098 * h - 4.33 * a
    }

    let activityMultiplier = 1.2
    switch (activity) {
      case "light":
        activityMultiplier = 1.375
        break
      case "moderate":
        activityMultiplier = 1.55
        break
      case "active":
        activityMultiplier = 1.725
        break
      case "veryactive":
        activityMultiplier = 1.9
        break
    }

    const tdee = bmr * activityMultiplier

    setResult({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
    })
  }

  const reset = () => {
    setAge("")
    setWeight("")
    setHeight("")
    setGender("male")
    setActivity("sedentary")
    setResult(null)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium">Age (years)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter age"
            className="calculator-input"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium">Gender</label>
          <select value={gender} onChange={(e) => setGender(e.target.value)} className="calculator-input">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight"
            className="calculator-input"
            step="0.1"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium">Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height"
            className="calculator-input"
            step="0.1"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Activity Level</label>
        <select value={activity} onChange={(e) => setActivity(e.target.value)} className="calculator-input w-full">
          <option value="sedentary">Sedentary (little/no exercise)</option>
          <option value="light">Light (1-3 days/week)</option>
          <option value="moderate">Moderate (3-5 days/week)</option>
          <option value="active">Active (6-7 days/week)</option>
          <option value="veryactive">Very Active (2x per day)</option>
        </select>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={calculateCalories}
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
              <p className="text-sm text-foreground/60">BMR</p>
              <p className="text-3xl font-bold gradient-text">{result.bmr}</p>
              <p className="text-xs text-foreground/50">kcal/day</p>
            </div>
            <div className="text-center space-y-2">
              <p className="text-sm text-foreground/60">TDEE</p>
              <p className="text-3xl font-bold gradient-text">{result.tdee}</p>
              <p className="text-xs text-foreground/50">kcal/day</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
