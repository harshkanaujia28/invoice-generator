"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, ArrowLeft } from "lucide-react"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setSubmitted(true)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <Link href="/login" className="flex items-center gap-2 text-primary hover:underline text-sm font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to login
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-card border border-border rounded-lg p-8">
            {!submitted ? (
              <>
                <h1 className="text-3xl font-bold text-foreground mb-2">Reset password</h1>
                <p className="text-muted-foreground mb-8">
                  Enter your email address and we'll send you a link to reset your password.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 bg-secondary border-border"
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {isLoading ? "Sending..." : "Send reset link"}
                  </Button>
                </form>
              </>
            ) : (
              <>
                <h1 className="text-3xl font-bold text-foreground mb-2">Check your email</h1>
                <p className="text-muted-foreground mb-8">
                  We've sent a password reset link to <span className="font-medium text-foreground">{email}</span>
                </p>

                <div className="bg-secondary p-4 rounded-lg text-sm text-foreground mb-6">
                  <p className="mb-2 font-medium">Didn't receive the email?</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Check your spam folder</li>
                    <li>Try a different email address</li>
                    <li>The link expires in 24 hours</li>
                  </ul>
                </div>

                <Button onClick={() => setSubmitted(false)} variant="outline" className="w-full border-border">
                  Try another email
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
