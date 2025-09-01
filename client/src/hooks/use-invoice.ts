import React, { useState, useEffect, useCallback } from "react";
import { Invoice, LineItem, invoiceSchema } from "@shared/schema";
import { saveInvoiceToStorage, loadInvoiceFromStorage } from "@/lib/invoice-storage";
import { useToast } from "@/hooks/use-toast";
import { pdf } from "@react-pdf/renderer";
import { PDFDocument } from "@/components/pdf-document";

const createEmptyLineItem = (): LineItem => ({
  id: crypto.randomUUID(),
  description: "",
  quantity: 1,
  rate: 0,
  amount: 0,
});

const createEmptyInvoice = (): Invoice => {
  const today = new Date().toISOString().split('T')[0];
  const nextMonth = new Date();
  nextMonth.setMonth(nextMonth.getMonth() + 1);
  const dueDate = nextMonth.toISOString().split('T')[0];

  return {
    fromName: "",
    fromEmail: "",
    fromAddress: "",
    clientName: "",
    clientEmail: "",
    clientAddress: "",
    number: "INV-001",
    issueDate: today,
    dueDate: dueDate,
    lineItems: [createEmptyLineItem()],
    taxRate: 0,
    taxAmount: 0,
    subtotal: 0,
    total: 0,
    notes: "",
  };
};

export function useInvoice() {
  const [invoice, setInvoice] = useState<Invoice>(createEmptyInvoice);
  const { toast } = useToast();

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadInvoiceFromStorage();
    if (saved) {
      setInvoice(saved);
    }
  }, []);

  // Calculate totals whenever line items or tax rate change
  useEffect(() => {
    const subtotal = invoice.lineItems.reduce((sum, item) => sum + item.amount, 0);
    const taxAmount = (subtotal * invoice.taxRate) / 100;
    const total = subtotal + taxAmount;

    setInvoice(prev => ({
      ...prev,
      subtotal,
      taxAmount,
      total,
    }));
  }, [invoice.lineItems, invoice.taxRate]);

  // Auto-save to localStorage
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      saveInvoiceToStorage(invoice);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [invoice]);

  const updateInvoice = useCallback((updates: Partial<Invoice>) => {
    setInvoice(prev => ({ ...prev, ...updates }));
  }, []);

  const updateLineItem = useCallback((index: number, updates: Partial<LineItem>) => {
    setInvoice(prev => {
      const newLineItems = [...prev.lineItems];
      const item = { ...newLineItems[index], ...updates };
      
      // Calculate amount
      item.amount = item.quantity * item.rate;
      
      newLineItems[index] = item;
      return { ...prev, lineItems: newLineItems };
    });
  }, []);

  const addLineItem = useCallback(() => {
    setInvoice(prev => ({
      ...prev,
      lineItems: [...prev.lineItems, createEmptyLineItem()],
    }));
  }, []);

  const removeLineItem = useCallback((index: number) => {
    setInvoice(prev => {
      if (prev.lineItems.length === 1) {
        toast({
          title: "Cannot remove item",
          description: "At least one line item is required",
          variant: "destructive",
        });
        return prev;
      }
      
      const newLineItems = prev.lineItems.filter((_, i) => i !== index);
      return { ...prev, lineItems: newLineItems };
    });
  }, [toast]);

  const clearInvoice = useCallback(() => {
    setInvoice(createEmptyInvoice());
    localStorage.removeItem("invoice-draft");
    toast({
      title: "Form cleared",
      description: "All fields have been reset",
    });
  }, [toast]);

  const downloadPDF = useCallback(async () => {
    try {
      // Validate the invoice first
      const result = invoiceSchema.safeParse(invoice);
      if (!result.success) {
        const firstError = result.error.issues[0];
        toast({
          title: "Validation Error",
          description: firstError.message,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Generating PDF...",
        description: "Please wait while we create your invoice",
      });

      const doc = React.createElement(PDFDocument, { invoice });
      const blob = await pdf(doc).toBlob();
      
      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `invoice-${invoice.number}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast({
        title: "PDF Generated!",
        description: "Your invoice has been downloaded successfully",
      });
    } catch (error) {
      console.error("PDF generation error:", error);
      toast({
        title: "PDF Generation Failed",
        description: "There was an error generating your PDF. Please try again.",
        variant: "destructive",
      });
    }
  }, [invoice, toast]);

  return {
    invoice,
    updateInvoice,
    updateLineItem,
    addLineItem,
    removeLineItem,
    clearInvoice,
    downloadPDF,
  };
}
