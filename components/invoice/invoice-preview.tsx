"use client"

interface InvoiceItem {
  id: number
  description: string
  quantity: number
  price: number
}

interface InvoicePreviewProps {
  invoiceData: any
}

export default function InvoicePreview({ invoiceData }: InvoicePreviewProps) {
  const subtotal = invoiceData.items.reduce((sum: number, item: InvoiceItem) => sum + item.quantity * item.price, 0)
  const discountAmount = (subtotal * invoiceData.discountRate) / 100
  const taxableAmount = subtotal - discountAmount
  const taxAmount = (taxableAmount * invoiceData.taxRate) / 100
  const total = taxableAmount + taxAmount

  return (
    <div className="p-8 h-full overflow-y-auto flex flex-col">
      <div className="bg-white text-foreground rounded-lg shadow-lg p-12 min-h-[11in] max-w-[8.5in] mx-auto w-full">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-bold text-primary">{invoiceData.companyName}</h1>
            <p className="text-sm text-muted-foreground">{invoiceData.companyAddress}</p>
            <p className="text-sm text-muted-foreground">{invoiceData.companyPhone}</p>
            <p className="text-sm text-muted-foreground">{invoiceData.companyEmail}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Invoice No.</p>
            <p className="text-lg font-semibold text-foreground">{invoiceData.invoiceNo}</p>
          </div>
        </div>

        {/* Invoice Details */}
        <div className="grid grid-cols-2 gap-12 mb-8 text-sm">
          <div>
            <p className="font-semibold text-foreground mb-2">Bill To:</p>
            <p className="text-foreground font-medium">{invoiceData.clientName}</p>
            <p className="text-muted-foreground">{invoiceData.clientAddress}</p>
            <p className="text-muted-foreground">{invoiceData.clientEmail}</p>
          </div>
          <div className="text-right">
            <div className="mb-2">
              <p className="text-muted-foreground">Date:</p>
              <p className="text-foreground font-medium">{invoiceData.date}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Due Date:</p>
              <p className="text-foreground font-medium">{invoiceData.dueDate}</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <table className="w-full mb-8 text-sm">
          <thead>
            <tr className="border-b-2 border-border">
              <th className="text-left font-semibold text-foreground py-2">Description</th>
              <th className="text-right font-semibold text-foreground py-2">Qty</th>
              <th className="text-right font-semibold text-foreground py-2">Unit Price</th>
              <th className="text-right font-semibold text-foreground py-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item: InvoiceItem) => (
              <tr key={item.id} className="border-b border-border">
                <td className="py-3 text-foreground">{item.description}</td>
                <td className="text-right py-3 text-foreground">{item.quantity}</td>
                <td className="text-right py-3 text-foreground">
                  {invoiceData.currency} {item.price.toFixed(2)}
                </td>
                <td className="text-right py-3 text-foreground font-medium">
                  {invoiceData.currency} {(item.quantity * item.price).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-end mb-8">
          <div className="w-64 space-y-2 text-sm">
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">Subtotal:</span>
              <span className="text-foreground font-medium">
                {invoiceData.currency} {subtotal.toFixed(2)}
              </span>
            </div>
            {invoiceData.discountRate > 0 && (
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Discount ({invoiceData.discountRate}%):</span>
                <span className="text-foreground font-medium">
                  -{invoiceData.currency} {discountAmount.toFixed(2)}
                </span>
              </div>
            )}
            {invoiceData.taxRate > 0 && (
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Tax ({invoiceData.taxRate}%):</span>
                <span className="text-foreground font-medium">
                  {invoiceData.currency} {taxAmount.toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex justify-between py-3 bg-primary/10 px-3 rounded-lg">
              <span className="font-semibold text-foreground">Total:</span>
              <span className="text-lg font-bold text-primary">
                {invoiceData.currency} {total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoiceData.notes && (
          <div className="border-t border-border pt-6 text-sm">
            <p className="font-semibold text-foreground mb-2">Notes:</p>
            <p className="text-muted-foreground whitespace-pre-wrap">{invoiceData.notes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-border mt-8 pt-6 text-center text-xs text-muted-foreground">
          <p>Generated by InvoicePro - Professional Invoice Generator</p>
        </div>
      </div>
    </div>
  )
}
