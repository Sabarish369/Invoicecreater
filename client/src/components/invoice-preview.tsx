import { Invoice } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";

interface InvoicePreviewProps {
  invoice: Invoice;
}

export function InvoicePreview({ invoice }: InvoicePreviewProps) {
  const [zoom, setZoom] = useState(0.8);

  const zoomIn = () => setZoom(prev => Math.min(prev + 0.1, 1.2));
  const zoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.5));

  return (
    <div className="lg:sticky lg:top-8">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Live Preview</CardTitle>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                data-testid="button-zoom-out"
                onClick={zoomOut}
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                data-testid="button-zoom-in"
                onClick={zoomIn}
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-muted p-4 rounded-lg overflow-auto" style={{ height: "600px" }}>
            <div 
              className="bg-white p-8 min-h-full shadow-lg"
              style={{ 
                transform: `scale(${zoom})`,
                transformOrigin: "top left",
                width: `${100/zoom}%`
              }}
            >
              {/* Invoice Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">INVOICE</h1>
                  <div className="text-gray-600">
                    <p className="font-semibold" data-testid="preview-from-name">
                      {invoice.fromName || "Your Business Name"}
                    </p>
                    <p data-testid="preview-from-email">
                      {invoice.fromEmail || "your@email.com"}
                    </p>
                    {invoice.fromAddress && (
                      <div className="whitespace-pre-line" data-testid="preview-from-address">
                        {invoice.fromAddress}
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900 mb-2">
                    <span data-testid="preview-invoice-number">{invoice.number}</span>
                  </div>
                  <div className="text-gray-600">
                    <p>Issue Date: <span data-testid="preview-issue-date">{invoice.issueDate}</span></p>
                    <p>Due Date: <span data-testid="preview-due-date">{invoice.dueDate}</span></p>
                  </div>
                </div>
              </div>

              {/* Bill To Section */}
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Bill To:</h2>
                <div className="text-gray-600">
                  <p className="font-semibold" data-testid="preview-client-name">
                    {invoice.clientName || "Client Company Name"}
                  </p>
                  {invoice.clientEmail && (
                    <p data-testid="preview-client-email">{invoice.clientEmail}</p>
                  )}
                  {invoice.clientAddress && (
                    <div className="whitespace-pre-line" data-testid="preview-client-address">
                      {invoice.clientAddress}
                    </div>
                  )}
                </div>
              </div>

              {/* Line Items Table */}
              <div className="mb-8">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 font-semibold text-gray-900">Description</th>
                      <th className="text-center py-3 font-semibold text-gray-900 w-20">Qty</th>
                      <th className="text-right py-3 font-semibold text-gray-900 w-24">Rate</th>
                      <th className="text-right py-3 font-semibold text-gray-900 w-24">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.lineItems.map((item, index) => (
                      <tr key={item.id} className="border-b border-gray-200">
                        <td className="py-3 text-gray-800" data-testid={`preview-item-description-${index}`}>
                          {item.description || `Item ${index + 1}`}
                        </td>
                        <td className="py-3 text-center text-gray-600" data-testid={`preview-item-quantity-${index}`}>
                          {item.quantity}
                        </td>
                        <td className="py-3 text-right text-gray-600" data-testid={`preview-item-rate-${index}`}>
                          ${item.rate.toFixed(2)}
                        </td>
                        <td className="py-3 text-right text-gray-800 font-medium" data-testid={`preview-item-amount-${index}`}>
                          ${item.amount.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals Section */}
              <div className="flex justify-end mb-8">
                <div className="w-64">
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="text-gray-800" data-testid="preview-subtotal">
                      ${invoice.subtotal.toFixed(2)}
                    </span>
                  </div>
                  {invoice.taxRate > 0 && (
                    <div className="flex justify-between py-2">
                      <span className="text-gray-600">Tax ({invoice.taxRate}%):</span>
                      <span className="text-gray-800" data-testid="preview-tax-amount">
                        ${invoice.taxAmount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between py-2 border-t-2 border-gray-300 font-bold text-lg">
                    <span className="text-gray-900">Total:</span>
                    <span className="text-gray-900" data-testid="preview-total">
                      ${invoice.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Notes Section */}
              {invoice.notes && (
                <div className="text-gray-600 text-sm">
                  <h3 className="font-semibold mb-2">Notes:</h3>
                  <p className="whitespace-pre-line" data-testid="preview-notes">
                    {invoice.notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
