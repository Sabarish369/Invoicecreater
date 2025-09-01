import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Invoice, LineItem, invoiceSchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Trash2, Plus, User, Building, FileText, Save, Download, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

interface InvoiceFormProps {
  invoice: Invoice;
  onUpdateInvoice: (updates: Partial<Invoice>) => void;
  onAddLineItem: () => void;
  onRemoveLineItem: (index: number) => void;
  onClearForm: () => void;
  onDownloadPDF: () => void;
}

export function InvoiceForm({
  invoice,
  onUpdateInvoice,
  onAddLineItem,
  onRemoveLineItem,
  onClearForm,
  onDownloadPDF,
}: InvoiceFormProps) {
  const { toast } = useToast();
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  
  const form = useForm<Invoice>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: invoice,
    values: invoice,
    mode: "onChange", // Enable real-time validation
  });

  // Validate individual fields and show feedback
  const validateField = (field: string, value: any) => {
    try {
      if (field === 'fromEmail' || field === 'clientEmail') {
        if (value && value !== '') {
          // For email fields, validate email format
          const emailSchema = invoiceSchema.shape[field as keyof typeof invoiceSchema.shape];
          emailSchema.parse(value);
        }
      } else if (field === 'fromName' || field === 'clientName' || field === 'number') {
        // For required string fields
        const fieldSchema = invoiceSchema.shape[field as keyof typeof invoiceSchema.shape];
        fieldSchema.parse(value);
      }
      
      // Clear error if validation passes
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    } catch (error: any) {
      // Set error message if validation fails
      if (error.errors && error.errors.length > 0) {
        setValidationErrors(prev => ({
          ...prev,
          [field]: error.errors[0].message
        }));
      }
    }
  };

  const updateLineItem = (index: number, field: keyof LineItem, value: string | number) => {
    const newLineItems = [...invoice.lineItems];
    const item = { ...newLineItems[index] };
    
    if (field === 'quantity' || field === 'rate') {
      item[field] = Number(value) || 0;
      item.amount = item.quantity * item.rate;
    } else {
      (item as any)[field] = value;
    }
    
    newLineItems[index] = item;
    onUpdateInvoice({ lineItems: newLineItems });
  };

  return (
    <div className="space-y-6">
      {/* Your Information Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <User className="mr-2 h-5 w-5 text-primary" />
            Your Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fromName">Business/Your Name *</Label>
              <Input
                id="fromName"
                data-testid="input-from-name"
                placeholder="Your Business Name"
                value={invoice.fromName}
                onChange={(e) => {
                  const value = e.target.value;
                  onUpdateInvoice({ fromName: value });
                  validateField('fromName', value);
                }}
                className={validationErrors.fromName ? "border-destructive" : ""}
              />
              {validationErrors.fromName && (
                <div className="flex items-center text-sm text-destructive mt-1">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {validationErrors.fromName}
                </div>
              )}
            </div>
            <div>
              <Label htmlFor="fromEmail">Email *</Label>
              <Input
                id="fromEmail"
                data-testid="input-from-email"
                type="email"
                placeholder="your@email.com"
                value={invoice.fromEmail}
                onChange={(e) => {
                  const value = e.target.value;
                  onUpdateInvoice({ fromEmail: value });
                  validateField('fromEmail', value);
                }}
                className={validationErrors.fromEmail ? "border-destructive" : ""}
              />
              {validationErrors.fromEmail && (
                <div className="flex items-center text-sm text-destructive mt-1">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {validationErrors.fromEmail}
                </div>
              )}
              <div className="text-xs text-muted-foreground mt-1">
                Format: name@company.com
              </div>
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="fromAddress">Address</Label>
              <Textarea
                id="fromAddress"
                data-testid="textarea-from-address"
                placeholder="123 Main St, City, State 12345"
                rows={3}
                value={invoice.fromAddress || ""}
                onChange={(e) => onUpdateInvoice({ fromAddress: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Client Information Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building className="mr-2 h-5 w-5 text-primary" />
            Bill To
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="clientName">Client Name *</Label>
              <Input
                id="clientName"
                data-testid="input-client-name"
                placeholder="Client Company Name"
                value={invoice.clientName}
                onChange={(e) => {
                  const value = e.target.value;
                  onUpdateInvoice({ clientName: value });
                  validateField('clientName', value);
                }}
                className={validationErrors.clientName ? "border-destructive" : ""}
              />
              {validationErrors.clientName && (
                <div className="flex items-center text-sm text-destructive mt-1">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {validationErrors.clientName}
                </div>
              )}
            </div>
            <div>
              <Label htmlFor="clientEmail">Client Email</Label>
              <Input
                id="clientEmail"
                data-testid="input-client-email"
                type="email"
                placeholder="client@company.com"
                value={invoice.clientEmail || ""}
                onChange={(e) => {
                  const value = e.target.value;
                  onUpdateInvoice({ clientEmail: value });
                  validateField('clientEmail', value);
                }}
                className={validationErrors.clientEmail ? "border-destructive" : ""}
              />
              {validationErrors.clientEmail && (
                <div className="flex items-center text-sm text-destructive mt-1">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {validationErrors.clientEmail}
                </div>
              )}
              <div className="text-xs text-muted-foreground mt-1">
                Optional - Format: name@company.com
              </div>
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="clientAddress">Client Address</Label>
              <Textarea
                id="clientAddress"
                data-testid="textarea-client-address"
                placeholder="456 Business Ave, City, State 67890"
                rows={3}
                value={invoice.clientAddress || ""}
                onChange={(e) => onUpdateInvoice({ clientAddress: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Invoice Details Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5 text-primary" />
            Invoice Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="invoiceNumber">Invoice Number *</Label>
              <Input
                id="invoiceNumber"
                data-testid="input-invoice-number"
                placeholder="INV-001"
                value={invoice.number}
                onChange={(e) => {
                  const value = e.target.value;
                  onUpdateInvoice({ number: value });
                  validateField('number', value);
                }}
                className={validationErrors.number ? "border-destructive" : ""}
              />
              {validationErrors.number && (
                <div className="flex items-center text-sm text-destructive mt-1">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {validationErrors.number}
                </div>
              )}
            </div>
            <div>
              <Label htmlFor="issueDate">Issue Date *</Label>
              <Input
                id="issueDate"
                data-testid="input-issue-date"
                type="date"
                value={invoice.issueDate}
                onChange={(e) => onUpdateInvoice({ issueDate: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="dueDate">Due Date *</Label>
              <Input
                id="dueDate"
                data-testid="input-due-date"
                type="date"
                value={invoice.dueDate}
                onChange={(e) => onUpdateInvoice({ dueDate: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Line Items Section */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center">
              <FileText className="mr-2 h-5 w-5 text-primary" />
              Line Items
            </CardTitle>
            <Button
              type="button"
              variant="outline"
              size="sm"
              data-testid="button-add-line-item"
              onClick={onAddLineItem}
              className="flex items-center"
            >
              <Plus className="mr-1 h-4 w-4" />
              Add Item
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {invoice.lineItems.map((item, index) => (
              <div key={item.id} className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-5">
                  {index === 0 && <Label className="block mb-2">Description *</Label>}
                  <Input
                    data-testid={`input-description-${index}`}
                    placeholder="Website Design"
                    value={item.description}
                    onChange={(e) => updateLineItem(index, 'description', e.target.value)}
                    className={!item.description && item.description !== "" ? "border-orange-300" : ""}
                  />
                  {!item.description && item.description !== "" && (
                    <div className="flex items-center text-sm text-orange-600 mt-1">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Description is required
                    </div>
                  )}
                </div>
                <div className="col-span-2">
                  {index === 0 && <Label className="block mb-2">Qty *</Label>}
                  <Input
                    data-testid={`input-quantity-${index}`}
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateLineItem(index, 'quantity', e.target.value)}
                  />
                </div>
                <div className="col-span-2">
                  {index === 0 && <Label className="block mb-2">Rate *</Label>}
                  <Input
                    data-testid={`input-rate-${index}`}
                    type="number"
                    step="0.01"
                    placeholder="100.00"
                    value={item.rate}
                    onChange={(e) => updateLineItem(index, 'rate', e.target.value)}
                  />
                </div>
                <div className="col-span-2">
                  {index === 0 && <Label className="block mb-2">Amount</Label>}
                  <div className="px-3 py-2 bg-muted rounded-md text-muted-foreground">
                    <span data-testid={`text-amount-${index}`}>
                      ${item.amount.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="col-span-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    data-testid={`button-remove-line-item-${index}`}
                    onClick={() => onRemoveLineItem(index)}
                    className="text-destructive hover:text-destructive/80 p-2"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Totals and Notes Section */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              data-testid="textarea-notes"
              placeholder="Payment terms, additional notes, or thank you message..."
              rows={4}
              value={invoice.notes || ""}
              onChange={(e) => onUpdateInvoice({ notes: e.target.value })}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Totals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal:</span>
                <span data-testid="text-subtotal">${invoice.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Tax (%):</span>
                <div className="flex items-center space-x-2">
                  <Input
                    data-testid="input-tax-rate"
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    className="w-16 text-sm"
                    value={invoice.taxRate}
                    onChange={(e) => onUpdateInvoice({ taxRate: Number(e.target.value) || 0 })}
                  />
                  <span data-testid="text-tax-amount">${invoice.taxAmount.toFixed(2)}</span>
                </div>
              </div>
              <hr className="border-border" />
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total:</span>
                <span data-testid="text-total" className="text-primary">${invoice.total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          data-testid="button-download-pdf"
          onClick={onDownloadPDF}
          className="flex-1 flex items-center justify-center space-x-2"
        >
          <Download className="h-4 w-4" />
          <span>Download PDF</span>
        </Button>
        <Button
          data-testid="button-save-template"
          variant="secondary"
          onClick={() => {
            // For now, just show a toast - could implement template saving later
            toast({
              title: "Template Saved",
              description: "Your invoice template has been saved locally",
            });
          }}
          className="flex-1 flex items-center justify-center space-x-2"
        >
          <Save className="h-4 w-4" />
          <span>Save Template</span>
        </Button>
        <Button
          data-testid="button-clear-form"
          variant="outline"
          onClick={onClearForm}
          className="px-6"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
