"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import InvoiceForm from "@/components/invoice/invoice-form"
import InvoicePreview from "@/components/invoice/invoice-preview"
import InvoicePreviewModal from "@/components/invoice/invoice-preview-modal"
import { ChevronLeft, Eye, Download, Share2, Save } from "lucide-react"

export default function CreateInvoicePage() {
  const [invoiceData, setInvoiceData] = useState({
    invoiceNo: "INV-001",
    date: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    currency: "USD",
    companyName: "Your Company",
    companyEmail: "info@company.com",
    companyPhone: "+1 (555) 000-0000",
    companyAddress: "123 Business St, City, State 12345",
    clientName: "Client Name",
    clientEmail: "client@example.com",
    clientAddress: "Client Address",
    items: [{ id: 1, description: "Consulting Services", quantity: 1, price: 1000 }],
    taxRate: 0,
    discountRate: 0,
    notes: "Thank you for your business!",
    logo: null,
  })

  const [showPreview, setShowPreview] = useState(true)
  const [activeTab, setActiveTab] = useState("details")
  const [showPreviewModal, setShowPreviewModal] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/30 to-background">
      <InvoicePreviewModal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        invoiceData={invoiceData}
      />

      <header className="sticky top-0 z-50 border-b border-border/50 glass-effect">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-xl hover:bg-muted/50">
                <ChevronLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Create Invoice
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-background hover:bg-muted/50 border-border/50 rounded-xl font-medium"
              onClick={() => setShowPreviewModal(true)}
            >
              <Eye className="w-4 h-4" />
              Preview
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-background hover:bg-muted/50 border-border/50 rounded-xl font-medium"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-background hover:bg-muted/50 border-border/50 rounded-xl font-medium"
            >
              <Share2 className="w-4 h-4" />
              Share
            </Button>
            <Button
              size="sm"
              className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:shadow-lg hover:shadow-primary/30 transition-all gap-2 font-semibold rounded-xl"
            >
              <Save className="w-4 h-4" />
              Save
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 min-h-[calc(100vh-4rem)]">
        {/* Left Sidebar - Form */}
        <div className="w-full lg:w-[45%] border-r border-border/50 overflow-y-auto">
          <InvoiceForm
            invoiceData={invoiceData}
            setInvoiceData={setInvoiceData}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </div>

        {/* Right Sidebar - Preview */}
        <div className="hidden lg:flex w-[55%] bg-background flex-col overflow-hidden">
          <InvoicePreview invoiceData={invoiceData} />
        </div>
      </div>
    </div>
  )
}
