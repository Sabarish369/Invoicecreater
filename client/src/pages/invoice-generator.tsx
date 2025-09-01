import { Link } from "wouter";
import { InvoiceForm } from "@/components/invoice-form";
import { InvoicePreview } from "@/components/invoice-preview";
import { useInvoice } from "@/hooks/use-invoice";
import { FileText, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InvoiceGenerator() {
  const { invoice, updateInvoice, addLineItem, removeLineItem, clearInvoice, downloadPDF } = useInvoice();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <div className="flex items-center space-x-3 cursor-pointer">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-semibold text-foreground">InvoiceGen</span>
              </div>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
              <Link href="/features">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Features</span>
              </Link>
              <Link href="/pricing">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Pricing</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">Create Your Invoice</h1>
          <p className="text-muted-foreground">Fill out the form below to generate a professional PDF invoice</p>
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
    </div>
  );
}
