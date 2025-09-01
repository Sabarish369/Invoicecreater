import { useState } from "react";
import { InvoiceForm } from "@/components/invoice-form";
import { InvoicePreview } from "@/components/invoice-preview";
import { useInvoice } from "@/hooks/use-invoice";

export default function InvoiceGenerator() {
  const { invoice, updateInvoice, addLineItem, removeLineItem, clearInvoice, downloadPDF } = useInvoice();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <i className="fas fa-file-invoice text-primary-foreground text-sm"></i>
              </div>
              <span className="text-xl font-semibold text-foreground">InvoiceGen</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Templates</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
                Sign Up Free
              </button>
            </nav>
            <button className="md:hidden text-foreground">
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Create Professional Invoices</h1>
          <p className="text-muted-foreground">Fill out the form below to generate a beautiful PDF invoice instantly</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <InvoiceForm 
            invoice={invoice}
            onUpdateInvoice={updateInvoice}
            onAddLineItem={addLineItem}
            onRemoveLineItem={removeLineItem}
            onClearForm={clearInvoice}
            onDownloadPDF={downloadPDF}
          />
          <InvoicePreview invoice={invoice} />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <i className="fas fa-file-invoice text-primary-foreground text-xs"></i>
              </div>
              <span className="text-sm text-muted-foreground">© 2024 InvoiceGen. Simple invoicing for creatives.</span>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
