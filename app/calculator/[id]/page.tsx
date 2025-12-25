"use client"

import type React from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import BMICalculator from "@/components/calculators/bmi-calculator"
import AgeCalculator from "@/components/calculators/age-calculator"
import EMICalculator from "@/components/calculators/emi-calculator"
import LandAreaCalculator from "@/components/calculators/land-area-calculator"
import HeightWeightCalculator from "@/components/calculators/height-weight-calculator"
import CurrencyConverter from "@/components/calculators/currency-converter"
import CompoundInterestCalculator from "@/components/calculators/compound-interest-calculator"
import CalorieCalculator from "@/components/calculators/calorie-calculator"
import DiscountCalculator from "@/components/calculators/discount-calculator"
import PercentageCalculator from "@/components/calculators/percentage-calculator"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState } from "react"

const calculatorComponents: Record<string, React.ReactNode> = {
  bmi: <BMICalculator />,
  age: <AgeCalculator />,
  emi: <EMICalculator />,
  "land-area": <LandAreaCalculator />,
  "height-weight": <HeightWeightCalculator />,
  currency: <CurrencyConverter />,
  "compound-interest": <CompoundInterestCalculator />,
  calorie: <CalorieCalculator />,
  discount: <DiscountCalculator />,
  percentage: <PercentageCalculator />,
}

const calculatorInfo: Record<string, { title: string; description: string; tips: string[] }> = {
  bmi: {
    title: "BMI Calculator",
    description: "Calculate your Body Mass Index to understand your weight relative to your height.",
    tips: [
      "BMI is a screening tool, not a diagnostic measure",
      "Use metric or imperial units as needed",
      "Categories: Underweight (<18.5), Normal (18.5-24.9), Overweight (25-29.9), Obese (≥30)",
    ],
  },
  age: {
    title: "Age Calculator",
    description: "Calculate your exact age including years, months, days, and hours.",
    tips: [
      "Shows your precise age breakdown",
      "Calculates total days you have lived",
      "Useful for age verification and calculations",
    ],
  },
  emi: {
    title: "EMI Calculator",
    description: "Calculate Equated Monthly Installment for loans and mortgages.",
    tips: [
      "Enter principal amount in your currency",
      "Interest rate should be annual percentage",
      "Loan duration is in months",
      "Shows monthly payment, total amount, and total interest",
    ],
  },
  "land-area": {
    title: "Land Area Calculator",
    description: "Convert land measurements between different units easily.",
    tips: [
      "Supports multiple units: m², ft², acres, hectares, km², guntha",
      "Enter any value and select the unit",
      "Get instant conversions to all other units",
      "Useful for real estate and agricultural purposes",
    ],
  },
  "height-weight": {
    title: "Height & Weight Converter",
    description: "Convert height and weight measurements between different units.",
    tips: [
      "Height: cm, m, mm, inches, feet",
      "Weight: kg, g, mg, pounds, ounces",
      "Convert both independently or together",
      "Real-time conversion support",
    ],
  },
  currency: {
    title: "Currency Converter",
    description: "Convert between major world currencies instantly.",
    tips: [
      "Supports 10 major currencies",
      "Rates are approximate for reference",
      "Use the swap button to reverse currencies",
      "Real-time conversion as you type",
    ],
  },
  "compound-interest": {
    title: "Compound Interest Calculator",
    description: "Calculate how your investments grow with compound interest over time.",
    tips: [
      "Higher compounding frequency means more interest earned",
      "Annual interest rate should be entered as a percentage",
      "Time period is in years",
      "Commonly used for savings, investments, and loans",
    ],
  },
  calorie: {
    title: "Calorie Calculator",
    description: "Calculate your Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE).",
    tips: [
      "BMR is calories burned at rest",
      "TDEE includes activity level",
      "Results help plan diet and fitness goals",
      "Based on Mifflin-St Jeor equation for BMR",
    ],
  },
  discount: {
    title: "Discount Calculator",
    description: "Quickly calculate how much you save with discounts.",
    tips: [
      "Enter original price and discount percentage",
      "Shows exact savings and final price",
      "Useful for shopping and comparing offers",
      "Works with any currency",
    ],
  },
  percentage: {
    title: "Percentage Calculator",
    description: "Solve percentage problems in multiple ways.",
    tips: [
      "Find percentage of a value",
      "Find what percentage one number is of another",
      "Calculate percentage change between values",
      "Useful for calculations, statistics, and analysis",
    ],
  },
}

export default function CalculatorPage({ params }: { params: { id: string } }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const calculatorId = params.id
  const component = calculatorComponents[calculatorId]
  const info = calculatorInfo[calculatorId]

  if (!component || !info) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold">Calculator Not Found</h1>
          <p className="text-foreground/60">The calculator you are looking for does not exist.</p>
          <Button asChild className="calculator-button bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" className="p-0">
              <Link href="/" className="flex items-center gap-2 hover:opacity-70">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                  ∑
                </div>
                <span className="font-bold">CalcHub</span>
              </Link>
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button asChild variant="outline" className="hidden md:flex calculator-button bg-transparent">
              <Link href="/">← Back Home</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Calculator */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold">{info.title}</h1>
              <p className="text-foreground/60">{info.description}</p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border shadow-lg">{component}</div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tips */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 space-y-4">
              <h3 className="font-semibold text-lg">Tips & Info</h3>
              <ul className="space-y-2">
                {info.tips.map((tip, idx) => (
                  <li key={idx} className="text-sm text-foreground/70 flex gap-2">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contribute */}
            <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
              <h3 className="font-semibold text-lg">Contribute</h3>
              <p className="text-sm text-foreground/60">
                Found a bug or want to improve this calculator? Contribute on GitHub!
              </p>
              <Button
                asChild
                className="w-full calculator-button bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  View on GitHub →
                </a>
              </Button>
            </div>

            {/* Other Calculators */}
            <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
              <h3 className="font-semibold text-lg">Other Calculators</h3>
              <div className="space-y-2">
                <Link
                  href="/calculator/bmi"
                  className={`block text-sm p-2 rounded-lg transition-colors ${
                    calculatorId === "bmi"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground/70"
                  }`}
                >
                  BMI Calculator
                </Link>
                <Link
                  href="/calculator/age"
                  className={`block text-sm p-2 rounded-lg transition-colors ${
                    calculatorId === "age"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground/70"
                  }`}
                >
                  Age Calculator
                </Link>
                <Link
                  href="/calculator/emi"
                  className={`block text-sm p-2 rounded-lg transition-colors ${
                    calculatorId === "emi"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground/70"
                  }`}
                >
                  EMI Calculator
                </Link>
                <Link
                  href="/calculator/land-area"
                  className={`block text-sm p-2 rounded-lg transition-colors ${
                    calculatorId === "land-area"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground/70"
                  }`}
                >
                  Land Area Calculator
                </Link>
                <Link
                  href="/calculator/height-weight"
                  className={`block text-sm p-2 rounded-lg transition-colors ${
                    calculatorId === "height-weight"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground/70"
                  }`}
                >
                  Height & Weight
                </Link>
                <Link
                  href="/calculator/currency"
                  className={`block text-sm p-2 rounded-lg transition-colors ${
                    calculatorId === "currency"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground/70"
                  }`}
                >
                  Currency Converter
                </Link>
                <Link
                  href="/calculator/compound-interest"
                  className={`block text-sm p-2 rounded-lg transition-colors ${
                    calculatorId === "compound-interest"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground/70"
                  }`}
                >
                  Compound Interest Calculator
                </Link>
                <Link
                  href="/calculator/calorie"
                  className={`block text-sm p-2 rounded-lg transition-colors ${
                    calculatorId === "calorie"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground/70"
                  }`}
                >
                  Calorie Calculator
                </Link>
                <Link
                  href="/calculator/discount"
                  className={`block text-sm p-2 rounded-lg transition-colors ${
                    calculatorId === "discount"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground/70"
                  }`}
                >
                  Discount Calculator
                </Link>
                <Link
                  href="/calculator/percentage"
                  className={`block text-sm p-2 rounded-lg transition-colors ${
                    calculatorId === "percentage"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground/70"
                  }`}
                >
                  Percentage Calculator
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-border/40 bg-secondary/30 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-foreground/60">
          <p>
            © 2025 CalcHub. Open source and free to use.{" "}
            <a href="https://github.com" className="text-primary hover:underline">
              Contribute on GitHub
            </a>
          </p>
        </div>
      </footer>
    </main>
  )
}
