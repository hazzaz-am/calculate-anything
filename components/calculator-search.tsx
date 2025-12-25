"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Calculator {
  id: string
  title: string
  description: string
  icon: string
}

interface CalculatorSearchProps {
  calculators: Calculator[]
}

export function CalculatorSearch({ calculators }: CalculatorSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCalculators = useMemo(() => {
    if (!searchQuery.trim()) {
      return calculators
    }

    const query = searchQuery.toLowerCase()
    return calculators.filter(
      (calc) => calc.title.toLowerCase().includes(query) || calc.description.toLowerCase().includes(query),
    )
  }, [searchQuery, calculators])

  const hasResults = filteredCalculators.length > 0
  const isSearching = searchQuery.trim().length > 0

  return (
    <div className="w-full space-y-6">
      {/* Search Input */}
      <div className="relative">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40 pointer-events-none" />
          <Input
            type="text"
            placeholder="Search calculators... (e.g., BMI, interest, currency)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-10 py-6 text-base rounded-xl border-2 border-border hover:border-primary/50 focus:border-primary transition-colors bg-card"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Results Info */}
      {isSearching && (
        <div className="text-sm text-foreground/60">
          {hasResults
            ? `Found ${filteredCalculators.length} calculator${filteredCalculators.length !== 1 ? "s" : ""}`
            : "No calculators found"}
        </div>
      )}

      {/* Results Grid */}
      {hasResults ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCalculators.map((calc) => (
            <Link
              key={calc.id}
              href={`/calculator/${calc.id}`}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-300" />

              <div className="relative p-8 space-y-4">
                <div className="text-5xl">{calc.icon}</div>
                <div>
                  <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{calc.title}</h4>
                  <p className="text-foreground/60 text-sm">{calc.description}</p>
                </div>
                <div className="pt-4 flex items-center text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
                  Use Calculator →
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : isSearching ? (
        <div className="rounded-2xl bg-card border border-dashed border-border p-12 text-center space-y-4">
          <div className="text-4xl opacity-40">🔍</div>
          <div>
            <h3 className="text-lg font-semibold mb-2">No calculators found</h3>
            <p className="text-foreground/60">Try searching with different keywords</p>
          </div>
        </div>
      ) : null}
    </div>
  )
}
