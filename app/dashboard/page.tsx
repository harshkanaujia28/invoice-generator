"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus, Search, Filter, Edit, Trash2, Eye, Download, TrendingUp, Clock, DollarSign } from "lucide-react"

export default function DashboardPage() {
  const [invoices] = useState([
    {
      id: 1,
      number: "INV-001",
      client: "Acme Corporation",
      amount: 2500,
      date: "2025-01-15",
      dueDate: "2025-02-15",
      status: "paid",
      currency: "USD",
    },
    {
      id: 2,
      number: "INV-002",
      client: "Tech Startup Inc",
      amount: 1800,
      date: "2025-01-10",
      dueDate: "2025-02-10",
      status: "pending",
      currency: "USD",
    },
    {
      id: 3,
      number: "INV-003",
      client: "Design Studio Co",
      amount: 3200,
      date: "2025-01-05",
      dueDate: "2025-02-05",
      status: "overdue",
      currency: "USD",
    },
    {
      id: 4,
      number: "INV-004",
      client: "Marketing Agency",
      amount: 5000,
      date: "2024-12-20",
      dueDate: "2025-01-20",
      status: "paid",
      currency: "USD",
    },
    {
      id: 5,
      number: "INV-005",
      client: "Consulting Partners",
      amount: 4200,
      date: "2024-12-15",
      dueDate: "2025-01-15",
      status: "paid",
      currency: "USD",
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.amount, 0)
  const paidInvoices = invoices.filter((inv) => inv.status === "paid").length
  const pendingInvoices = invoices.filter((inv) => inv.status === "pending").length

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/30 to-background">
      <header className="sticky top-0 z-50 border-b border-border/50 glass-effect">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/20">
              IP
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              InvoicePro
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="font-medium">
              Account
            </Button>
            <Button variant="ghost" size="sm" className="font-medium">
              Sign out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-2">Dashboard</h2>
            <p className="text-lg text-muted-foreground">Manage and track your invoices</p>
          </div>
          <Link href="/create">
            <Button className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:shadow-xl hover:shadow-primary/30 transition-all hover:scale-105 gap-2 h-12 px-6 font-semibold">
              <Plus className="w-5 h-5" />
              New Invoice
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="group relative bg-card border border-border/50 rounded-2xl p-8 overflow-hidden hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/20 via-blue-500/10 to-transparent rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Total Revenue</p>
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <p className="text-4xl font-bold text-foreground mb-2">${totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground font-medium">{invoices.length} total invoices</p>
            </div>
          </div>

          <div className="group relative bg-card border border-border/50 rounded-2xl p-8 overflow-hidden hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-green-500/20 via-green-500/10 to-transparent rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Paid Invoices</p>
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <p className="text-4xl font-bold text-green-600 mb-2">{paidInvoices}</p>
              <p className="text-sm text-muted-foreground font-medium">
                $
                {invoices
                  .filter((i) => i.status === "paid")
                  .reduce((sum, i) => sum + i.amount, 0)
                  .toLocaleString()}{" "}
                collected
              </p>
            </div>
          </div>

          <div className="group relative bg-card border border-border/50 rounded-2xl p-8 overflow-hidden hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-500/20 via-amber-500/10 to-transparent rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Pending</p>
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
              </div>
              <p className="text-4xl font-bold text-amber-600 mb-2">{pendingInvoices}</p>
              <p className="text-sm text-muted-foreground font-medium">
                $
                {invoices
                  .filter((i) => i.status === "pending")
                  .reduce((sum, i) => sum + i.amount, 0)
                  .toLocaleString()}{" "}
                outstanding
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border/50 rounded-2xl shadow-lg overflow-hidden">
          {/* Table Header */}
          <div className="border-b border-border/50 px-8 py-6 flex items-center justify-between bg-gradient-to-r from-muted/30 to-transparent">
            <h3 className="text-xl font-bold text-foreground">Recent Invoices</h3>
            <div className="flex items-center gap-3">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search invoices..."
                  className="pl-10 pr-4 py-2.5 text-sm bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <Button
                variant="outline"
                size="icon"
                className="border-border bg-background hover:bg-muted/50 rounded-xl"
              >
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Table Body */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50 bg-muted/20">
                  <th className="px-8 py-4 text-left text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Invoice
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="px-8 py-5 text-sm font-bold text-foreground">{invoice.number}</td>
                    <td className="px-8 py-5 text-sm font-medium text-foreground">{invoice.client}</td>
                    <td className="px-8 py-5 text-sm font-bold text-foreground">
                      {invoice.currency} {invoice.amount.toLocaleString()}
                    </td>
                    <td className="px-8 py-5 text-sm text-muted-foreground font-medium">{invoice.date}</td>
                    <td className="px-8 py-5 text-sm">
                      <span
                        className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide ${getStatusColor(invoice.status)}`}
                      >
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-sm">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-9 h-9 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-9 h-9 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-9 h-9 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-9 h-9 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
