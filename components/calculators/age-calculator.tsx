"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface AgeResult {
  years: number
  months: number
  days: number
  totalDays: number
  hours: number
}

export default function AgeCalculator() {
  const [dateOfBirth, setDateOfBirth] = useState("")
  const [age, setAge] = useState<AgeResult | null>(null)

  const calculateAge = () => {
    if (!dateOfBirth) return

    const birthDate = new Date(dateOfBirth)
    const today = new Date()

    let years = today.getFullYear() - birthDate.getFullYear()
    let months = today.getMonth() - birthDate.getMonth()
    let days = today.getDate() - birthDate.getDate()

    if (days < 0) {
      months--
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0)
      days += prevMonth.getDate()
    }

    if (months < 0) {
      years--
      months += 12
    }

    const totalDays = Math.floor((today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24))
    const hours = today.getHours()

    setAge({
      years,
      months,
      days,
      totalDays,
      hours,
    })
  }

  const reset = () => {
    setDateOfBirth("")
    setAge(null)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-medium">Date of Birth</label>
        <input
          type="date"
          value={dateOfBirth}
          onChange={(e) => setDateOfBirth(e.target.value)}
          className="calculator-input"
          max={new Date().toISOString().split("T")[0]}
        />
      </div>

      <div className="flex gap-3">
        <Button
          onClick={calculateAge}
          className="flex-1 calculator-button bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Calculate Age
        </Button>
        <Button onClick={reset} variant="outline" className="flex-1 calculator-button bg-transparent">
          Reset
        </Button>
      </div>

      {age !== null && (
        <div className="mt-8 space-y-4">
          <div className="grid grid-cols-4 gap-3">
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
              <p className="text-2xl font-bold text-primary">{age.years}</p>
              <p className="text-xs text-foreground/60">Years</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
              <p className="text-2xl font-bold text-primary">{age.months}</p>
              <p className="text-xs text-foreground/60">Months</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
              <p className="text-2xl font-bold text-primary">{age.days}</p>
              <p className="text-xs text-foreground/60">Days</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
              <p className="text-2xl font-bold text-primary">{age.hours}</p>
              <p className="text-xs text-foreground/60">Hours</p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 space-y-3">
            <p className="text-sm">
              <span className="text-foreground/60">Total Days Lived:</span>
              <span className="font-bold ml-2 text-primary">{age.totalDays.toLocaleString()}</span>
            </p>
            <p className="text-xs text-foreground/60">
              You have lived {age.totalDays} days, {age.hours} hours as of today.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
