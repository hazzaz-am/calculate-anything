"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { CalculatorSearch } from "@/components/calculator-search"

const calculators = [
  {
    id: "bmi",
    title: "BMI Calculator",
    description: "Calculate your Body Mass Index",
    icon: "⚖️",
  },
  {
    id: "age",
    title: "Age Calculator",
    description: "Find your exact age in years, months, days",
    icon: "🎂",
  },
  {
    id: "emi",
    title: "EMI Calculator",
    description: "Calculate loan EMI and repayment",
    icon: "💰",
  },
  {
    id: "land-area",
    title: "Land Area Calculator",
    description: "Convert and calculate land measurements",
    icon: "📐",
  },
  {
    id: "height-weight",
    title: "Height & Weight",
    description: "Convert units for height and weight",
    icon: "📏",
  },
  {
    id: "currency",
    title: "Currency Converter",
    description: "Convert between different currencies",
    icon: "💵",
  },
  {
    id: "compound-interest",
    title: "Compound Interest",
    description: "Calculate compound interest on investments",
    icon: "📈",
  },
  {
    id: "calorie",
    title: "Calorie Calculator",
    description: "Calculate your daily calorie needs (BMR & TDEE)",
    icon: "🔥",
  },
  {
    id: "discount",
    title: "Discount Calculator",
    description: "Calculate discounts and savings",
    icon: "🏷️",
  },
  {
    id: "percentage",
    title: "Percentage Calculator",
    description: "Calculate percentages and percentage changes",
    icon: "📊",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
              ∑
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              CalcHub
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <nav className="hidden md:flex items-center gap-8">
              <a href="#calculators" className="text-foreground/70 hover:text-foreground transition-colors">
                Calculators
              </a>
              <a href="https://github.com" className="text-foreground/70 hover:text-foreground transition-colors">
                GitHub
              </a>
              <a href="#contribute" className="text-foreground/70 hover:text-foreground transition-colors">
                Contribute
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="block">Essential Calculators</span>
            <span className="block gradient-text">For Your Daily Life</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-foreground/70">
            Free, open-source collection of useful calculators. No ads, no tracking, completely transparent. Join our
            community and contribute!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild className="calculator-button bg-primary text-primary-foreground hover:bg-primary/90">
              <a href="#calculators">Explore Calculators</a>
            </Button>
            <Button asChild variant="outline" className="calculator-button bg-transparent">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                View on GitHub
              </a>
            </Button>
          </div>
        </div>

        {/* Calculator Grid with Search */}
        <section id="calculators" className="space-y-8">
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-2">Available Calculators</h3>
            <p className="text-foreground/60">Choose a calculator or search to get started</p>
          </div>

          <CalculatorSearch calculators={calculators} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {calculators.map((calc) => (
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
        </section>

        {/* Contribute Section */}
        <section id="contribute" className="mt-24 space-y-8">
          <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 p-12 text-center space-y-4">
            <h3 className="text-3xl font-bold">Contribute to CalcHub</h3>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              This is an open-source project. We welcome contributions from developers of all skill levels. Add new
              calculators, improve existing ones, or enhance the design.
            </p>
            <Button asChild className="calculator-button bg-primary text-primary-foreground hover:bg-primary/90">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                Fork on GitHub
              </a>
            </Button>
          </div>
        </section>
      </section>

      {/* Footer */}
      <footer className="mt-20 border-t border-border/40 bg-secondary/30 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-2">
              <h4 className="font-bold">CalcHub</h4>
              <p className="text-sm text-foreground/60">Open-source calculators for daily life</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Product</h4>
              <ul className="space-y-1 text-sm text-foreground/60">
                <li>
                  <a href="#calculators" className="hover:text-foreground transition-colors">
                    Calculators
                  </a>
                </li>
                <li>
                  <a href="https://github.com" className="hover:text-foreground transition-colors">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Community</h4>
              <ul className="space-y-1 text-sm text-foreground/60">
                <li>
                  <a href="https://github.com" className="hover:text-foreground transition-colors">
                    Contribute
                  </a>
                </li>
                <li>
                  <a href="https://github.com" className="hover:text-foreground transition-colors">
                    Report Issues
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Legal</h4>
              <ul className="space-y-1 text-sm text-foreground/60">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    License
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border/40 text-center text-sm text-foreground/60">
            <p>© 2025 CalcHub. Open source and free to use.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
