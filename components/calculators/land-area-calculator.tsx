"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

type Unit = "sqm" | "sqft" | "acre" | "hectare" | "sqkm" | "guntha"

interface UnitInfo {
  name: string
  toSqm: number
}

const units: Record<Unit, UnitInfo> = {
  sqm: { name: "Square Meter (m²)", toSqm: 1 },
  sqft: { name: "Square Feet (ft²)", toSqm: 0.092903 },
  acre: { name: "Acre", toSqm: 4046.86 },
  hectare: { name: "Hectare", toSqm: 10000 },
  sqkm: { name: "Square Kilometer (km²)", toSqm: 1000000 },
  guntha: { name: "Guntha", toSqm: 101.17 },
}

export default function LandAreaCalculator() {
  const [value, setValue] = useState("")
  const [fromUnit, setFromUnit] = useState<Unit>("sqft")
  const [results, setResults] = useState<Record<Unit, number> | null>(null)

  const convert = () => {
    if (!value) return

    const baseValue = Number.parseFloat(value) * units[fromUnit].toSqm
    const converted: Record<Unit, number> = {} as Record<Unit, number>

    Object.entries(units).forEach(([unit, info]) => {
      converted[unit as Unit] = baseValue / info.toSqm
    })

    setResults(converted)
  }

  const reset = () => {
    setValue("")
    setResults(null)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-medium">Enter Value</label>
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter area value"
          className="calculator-input"
          step="0.01"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Unit</label>
        <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value as Unit)} className="calculator-input">
          {Object.entries(units).map(([unit, info]) => (
            <option key={unit} value={unit}>
              {info.name}
            </option>
          ))}
        </select>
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
        <div className="mt-8 space-y-3">
          <p className="text-sm font-semibold text-foreground/60">Converted Values:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.entries(units).map(([unit, info]) => (
              <div
                key={unit}
                className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <p className="text-xs text-foreground/60 mb-1">{info.name}</p>
                <p className="text-lg font-bold text-primary">
                  {results[unit as Unit].toLocaleString(undefined, {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 4,
                  })}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
