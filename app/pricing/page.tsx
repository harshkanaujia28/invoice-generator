"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Check, ChevronLeft } from "lucide-react"

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "0",
      description: "Perfect for getting started",
      cta: "Start Free",
      featured: false,
      features: [
        "Up to 10 invoices/month",
        "Basic customization",
        "PDF download",
        "Single user",
        "Email support",
        "No credit card required",
      ],
    },
    {
      name: "Pro Monthly",
      price: "9.99",
      period: "/month",
      description: "For growing freelancers",
      cta: "Subscribe Now",
      featured: true,
      features: [
        "Unlimited invoices",
        "Full customization",
        "PDF & email sending",
        "Multi-user access",
        "Priority support",
        "Invoice templates",
        "Client portal",
        "Payment reminders",
      ],
    },
    {
      name: "Pro Yearly",
      price: "79.99",
      period: "/year",
      description: "Save with annual billing",
      cta: "Subscribe Now",
      featured: false,
      badge: "Save 33%",
      features: [
        "Unlimited invoices",
        "Full customization",
        "PDF & email sending",
        "Multi-user access",
        "Priority support",
        "Invoice templates",
        "Client portal",
        "Payment reminders",
        "Advanced analytics",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-primary hover:underline text-sm font-medium">
            <ChevronLeft className="w-4 h-4" />
            Back
          </Link>
          <h1 className="text-lg font-semibold text-foreground">Pricing</h1>
          <div className="w-12" />
        </div>
      </header>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-foreground mb-4">Simple, transparent pricing</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your business. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-lg border transition ${
                plan.featured
                  ? "border-primary bg-card ring-2 ring-primary/20 lg:scale-105"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="px-4 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="h-32 relative overflow-hidden rounded-t-lg bg-gradient-to-br from-primary/10 to-primary/5">
                <Image
                  src={`/.jpg?height=200&width=300&query=${plan.name} pricing plan illustration`}
                  alt={plan.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-5xl font-bold text-foreground">${plan.price}</span>
                    {plan.period && <span className="text-muted-foreground ml-2">{plan.period}</span>}
                  </div>
                </div>

                <Button
                  className={`w-full mb-8 ${
                    plan.featured ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border-border"
                  }`}
                  variant={plan.featured ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-4">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="bg-secondary rounded-lg p-12 mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                q: "Can I cancel anytime?",
                a: "Yes, cancel your subscription at any time with no penalties. Your access continues until the end of your billing period.",
              },
              {
                q: "Do you offer discounts?",
                a: "Yes! Annual plans include a 33% discount compared to monthly billing. Contact sales for volume discounts.",
              },
              {
                q: "Is there a free trial?",
                a: "All paid plans include a 14-day free trial. No credit card required to start.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, PayPal, and bank transfers for annual plans.",
              },
            ].map((item, i) => (
              <div key={i}>
                <h4 className="font-semibold text-foreground mb-2">{item.q}</h4>
                <p className="text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-6">Ready to streamline your invoicing?</p>
          <Link href="/create">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
