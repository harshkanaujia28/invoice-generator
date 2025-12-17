"use client"

import { X, Download, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface InvoicePreviewModalProps {
  isOpen: boolean
  onClose: () => void
  invoiceData: any
}

export default function InvoicePreviewModal({ isOpen, onClose, invoiceData }: InvoicePreviewModalProps) {
  if (!isOpen) return null

  const subtotal = invoiceData.items.reduce((sum: number, item: any) => sum + item.quantity * item.price, 0)
  const taxAmount = subtotal * (invoiceData.taxRate / 100)
  const discountAmount = subtotal * (invoiceData.discountRate / 100)
  const total = subtotal + taxAmount - discountAmount

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="relative z-10 w-11/12 max-w-2xl max-h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-900">Invoice Preview</h2>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-gray-100 transition">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Preview Content - A4 sized */}
        <div className="flex-1 overflow-y-auto bg-gray-100 p-8 flex items-center justify-center">
          <div className="w-full max-w-2xl bg-white shadow-lg p-12 rounded-lg">
            {/* Invoice Header */}
            <div className="flex items-start justify-between mb-12 pb-8 border-b-2 border-gray-200">
              <div>
                {invoiceData.logo ? (
                  <Image
                    src={invoiceData.logo || "/placeholder.svg"}
                    alt="Company Logo"
                    width={120}
                    height={60}
                    className="mb-4"
                  />
                ) : (
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold mb-4">
                    IP
                  </div>
                )}
                <h1 className="text-2xl font-bold text-gray-900">{invoiceData.companyName}</h1>
              </div>
              <div className="text-right">
                <p className="text-gray-600 text-sm">Invoice Number</p>
                <p className="text-lg font-semibold text-gray-900">{invoiceData.invoiceNo}</p>
                <p className="text-gray-600 text-sm mt-4">Invoice Date</p>
                <p className="text-gray-900">{new Date(invoiceData.date).toLocaleDateString()}</p>
              </div>
            </div>

            {/* Company & Client Info */}
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div>
                <p className="text-gray-600 text-sm font-semibold mb-2">FROM</p>
                <p className="text-gray-900 font-semibold">{invoiceData.companyName}</p>
                <p className="text-gray-600 text-sm">{invoiceData.companyEmail}</p>
                <p className="text-gray-600 text-sm">{invoiceData.companyPhone}</p>
                <p className="text-gray-600 text-sm">{invoiceData.companyAddress}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm font-semibold mb-2">BILL TO</p>
                <p className="text-gray-900 font-semibold">{invoiceData.clientName}</p>
                <p className="text-gray-600 text-sm">{invoiceData.clientEmail}</p>
                <p className="text-gray-600 text-sm">{invoiceData.clientAddress}</p>
              </div>
            </div>

            {/* Items Table */}
            <table className="w-full mb-8 border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-200">
                  <th className="text-left px-4 py-2 font-semibold text-gray-900">Description</th>
                  <th className="text-right px-4 py-2 font-semibold text-gray-900">Qty</th>
                  <th className="text-right px-4 py-2 font-semibold text-gray-900">Unit Price</th>
                  <th className="text-right px-4 py-2 font-semibold text-gray-900">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoiceData.items.map((item: any, idx: number) => (
                  <tr key={idx} className="border-b border-gray-200">
                    <td className="px-4 py-3 text-gray-900">{item.description}</td>
                    <td className="text-right px-4 py-3 text-gray-900">{item.quantity}</td>
                    <td className="text-right px-4 py-3 text-gray-900">
                      {invoiceData.currency} {item.price.toFixed(2)}
                    </td>
                    <td className="text-right px-4 py-3 text-gray-900">
                      {invoiceData.currency} {(item.quantity * item.price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="flex justify-end mb-8">
              <div className="w-64 space-y-2">
                <div className="flex justify-between text-gray-900">
                  <span>Subtotal:</span>
                  <span>
                    {invoiceData.currency} {subtotal.toFixed(2)}
                  </span>
                </div>
                {invoiceData.taxRate > 0 && (
                  <div className="flex justify-between text-gray-900">
                    <span>Tax ({invoiceData.taxRate}%):</span>
                    <span>
                      {invoiceData.currency} {taxAmount.toFixed(2)}
                    </span>
                  </div>
                )}
                {invoiceData.discountRate > 0 && (
                  <div className="flex justify-between text-gray-900">
                    <span>Discount ({invoiceData.discountRate}%):</span>
                    <span>
                      -{invoiceData.currency} {discountAmount.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold text-gray-900 border-t-2 border-gray-200 pt-2">
                  <span>Total:</span>
                  <span>
                    {invoiceData.currency} {total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {invoiceData.notes && (
              <div className="mb-8 p-4 bg-gray-50 rounded">
                <p className="text-sm font-semibold text-gray-900 mb-2">Notes</p>
                <p className="text-gray-600 text-sm">{invoiceData.notes}</p>
              </div>
            )}

            {/* Footer */}
            <div className="text-center text-xs text-gray-500 border-t border-gray-200 pt-6">
              <p>Generated with InvoicePro — Professional Invoicing Made Simple</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="border-t border-gray-200 bg-white px-6 py-4 flex gap-3 justify-end">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Printer className="w-4 h-4" />
            Print
          </Button>
          <Button size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
