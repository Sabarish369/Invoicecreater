import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Check, Star, Zap, Crown } from "lucide-react";

export default function Pricing() {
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
              <Link href="/features">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Features</span>
              </Link>
              <Link href="/pricing">
                <span className="text-foreground font-medium">Pricing</span>
              </Link>
              <Link href="/generator">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Create Invoice
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-foreground mb-6">
            Simple, transparent pricing
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Start free, upgrade when you need more features
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Free Plan */}
            <Card className="relative border-0 shadow-xl bg-gradient-to-br from-card to-card/80 hover:shadow-2xl transition-all duration-500 hover:scale-105">
              <CardHeader className="text-center pb-8">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 shadow-lg">
                  <Zap className="h-12 w-12 text-primary" />
                </div>
                <CardTitle className="text-3xl font-bold">Free</CardTitle>
                <div className="mt-6">
                  <span className="text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">$0</span>
                  <span className="text-muted-foreground text-lg">/forever</span>
                </div>
                <p className="text-muted-foreground mt-3 text-lg">Perfect for getting started</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Unlimited invoices</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Professional PDF generation</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Live preview</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Auto-save drafts</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>No account required</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Email validation</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Mobile responsive</span>
                  </li>
                </ul>
                <div className="pt-6">
                  <Link href="/generator">
                    <Button className="w-full" variant="outline">
                      Start Creating Free
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="relative border-2 border-primary/50 shadow-2xl bg-gradient-to-br from-primary/5 via-card to-card/80 hover:shadow-primary/20 transition-all duration-500 hover:scale-105">
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground px-6 py-2 rounded-full text-sm font-semibold flex items-center shadow-lg">
                  <Star className="h-4 w-4 mr-2 fill-current" />
                  Coming Soon
                </div>
              </div>
              <CardHeader className="text-center pb-8 pt-12">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-xl">
                  <Crown className="h-12 w-12 text-primary-foreground" />
                </div>
                <CardTitle className="text-3xl font-bold">Pro</CardTitle>
                <div className="mt-6">
                  <span className="text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">$5</span>
                  <span className="text-muted-foreground text-lg">/month</span>
                </div>
                <p className="text-muted-foreground mt-3 text-lg">For growing businesses</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-muted-foreground mb-4 font-medium">
                  Everything in Free, plus:
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Save unlimited clients</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Invoice templates</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Custom logo upload</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Invoice status tracking</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Color customization</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Export to multiple formats</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span>Priority support</span>
                  </li>
                </ul>
                <div className="pt-6">
                  <Button className="w-full" disabled>
                    Available Soon
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Frequently Asked Questions</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Is the free version really free forever?</h3>
              <p className="text-muted-foreground">
                Yes! You can create unlimited invoices with our free version. No hidden fees, no trial periods.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Do I need to create an account?</h3>
              <p className="text-muted-foreground">
                Not for the free version! You can start creating invoices immediately. Pro features will require an account.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Can I use this for commercial purposes?</h3>
              <p className="text-muted-foreground">
                Absolutely! InvoiceGen is designed for freelancers, agencies, and businesses of all sizes.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">When will Pro features be available?</h3>
              <p className="text-muted-foreground">
                We're working hard on Pro features and expect to launch them in Q2 2024. Sign up for updates!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to simplify your invoicing?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Start with our free version and upgrade when you're ready
          </p>
          <Link href="/generator">
            <Button size="lg" className="text-lg px-8 py-6">
              Create Your First Invoice
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}