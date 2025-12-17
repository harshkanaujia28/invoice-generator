"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Trash2 } from "lucide-react"

interface InvoiceItem {
  id: number
  description: string
  quantity: number
  price: number
}

interface InvoiceFormProps {
  invoiceData: any
  setInvoiceData: (data: any) => void
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function InvoiceForm({ invoiceData, setInvoiceData, activeTab, setActiveTab }: InvoiceFormProps) {
  const handleInputChange = (field: string, value: any) => {
    setInvoiceData({
      ...invoiceData,
      [field]: value,
    })
  }

  const handleItemChange = (id: number, field: string, value: any) => {
    const updatedItems = invoiceData.items.map((item: InvoiceItem) =>
      item.id === id ? { ...item, [field]: value } : item,
    )
    setInvoiceData({ ...invoiceData, items: updatedItems })
  }

  const addItem = () => {
    const newId = Math.max(...invoiceData.items.map((item: InvoiceItem) => item.id), 0) + 1
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, { id: newId, description: "", quantity: 1, price: 0 }],
    })
  }

  const removeItem = (id: number) => {
    setInvoiceData({
      ...invoiceData,
      items: invoiceData.items.filter((item: InvoiceItem) => item.id !== id),
    })
  }

  return (
    <div className="divide-y divide-border">
      {/* Tabs */}
      <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex gap-2 z-40">
        <button
          onClick={() => setActiveTab("details")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === "details"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Details
        </button>
        <button
          onClick={() => setActiveTab("items")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === "items" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Items
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === "settings"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Settings
        </button>
      </div>

      {/* Details Tab */}
      {activeTab === "details" && (
        <div className="p-6 space-y-6">
          <div>
            <h3 className="font-semibold text-foreground mb-4">Invoice Details</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Invoice No.</label>
                  <Input
                    value={invoiceData.invoiceNo}
                    onChange={(e) => handleInputChange("invoiceNo", e.target.value)}
                    className="bg-secondary border-border"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Currency</label>
                  <select
                    value={invoiceData.currency}
                    onChange={(e) => handleInputChange("currency", e.target.value)}
                    className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm"
                  >
                    <option>USD</option>
                    <option>EUR</option>
                    <option>GBP</option>
                    <option>CAD</option>
                    <option>AUD</option>
                    <option>INR</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Date</label>
                  <Input
                    type="date"
                    value={invoiceData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    className="bg-secondary border-border"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Due Date</label>
                  <Input
                    type="date"
                    value={invoiceData.dueDate}
                    onChange={(e) => handleInputChange("dueDate", e.target.value)}
                    className="bg-secondary border-border"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Company Details</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Company Name</label>
                <Input
                  value={invoiceData.companyName}
                  onChange={(e) => handleInputChange("companyName", e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                <Input
                  type="email"
                  value={invoiceData.companyEmail}
                  onChange={(e) => handleInputChange("companyEmail", e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Phone</label>
                <Input
                  value={invoiceData.companyPhone}
                  onChange={(e) => handleInputChange("companyPhone", e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Address</label>
                <textarea
                  value={invoiceData.companyAddress}
                  onChange={(e) => handleInputChange("companyAddress", e.target.value)}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm resize-none"
                  rows={3}
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Client Details</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Client Name</label>
                <Input
                  value={invoiceData.clientName}
                  onChange={(e) => handleInputChange("clientName", e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                <Input
                  type="email"
                  value={invoiceData.clientEmail}
                  onChange={(e) => handleInputChange("clientEmail", e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Address</label>
                <textarea
                  value={invoiceData.clientAddress}
                  onChange={(e) => handleInputChange("clientAddress", e.target.value)}
                  className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm resize-none"
                  rows={3}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Items Tab */}
      {activeTab === "items" && (
        <div className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground">Invoice Items</h3>
          <div className="space-y-4">
            {invoiceData.items.map((item: InvoiceItem) => (
              <div key={item.id} className="p-4 border border-border rounded-lg bg-secondary space-y-3">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Description</label>
                  <Input
                    value={item.description}
                    onChange={(e) => handleItemChange(item.id, "description", e.target.value)}
                    placeholder="Item description"
                    className="bg-background border-border"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Qty</label>
                    <Input
                      type="number"
                      min="0"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(item.id, "quantity", Number.parseFloat(e.target.value))}
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Price</label>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.price}
                      onChange={(e) => handleItemChange(item.id, "price", Number.parseFloat(e.target.value))}
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Total</label>
                    <div className="flex items-center justify-center h-10 bg-background rounded-lg text-sm font-medium text-foreground">
                      {(item.quantity * item.price).toFixed(2)}
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-destructive hover:bg-destructive/10 gap-2"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="w-4 h-4" />
                  Remove
                </Button>
              </div>
            ))}
          </div>
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2" onClick={addItem}>
            <Plus className="w-4 h-4" />
            Add New Item
          </Button>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === "settings" && (
        <div className="p-6 space-y-6">
          <div>
            <h3 className="font-semibold text-foreground mb-4">Tax & Discount</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Tax Rate (%)</label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={invoiceData.taxRate}
                  onChange={(e) => handleInputChange("taxRate", Number.parseFloat(e.target.value))}
                  className="bg-secondary border-border"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Discount Rate (%)</label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={invoiceData.discountRate}
                  onChange={(e) => handleInputChange("discountRate", Number.parseFloat(e.target.value))}
                  className="bg-secondary border-border"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Notes & Terms</h3>
            <textarea
              value={invoiceData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              className="w-full px-3 py-2 bg-secondary border border-border rounded-lg text-sm resize-none"
              rows={5}
              placeholder="Add payment terms or special notes"
            />
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Logo</h3>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:bg-secondary transition">
              <p className="text-sm text-muted-foreground">Click to upload logo</p>
              <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 2MB</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
