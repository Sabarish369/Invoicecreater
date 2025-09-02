import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Zap, Download, Shield, Clock, Star } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-xl border-b border-border/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/">
              <div className="flex items-center space-x-3 cursor-pointer group">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:shadow-primary/25 transition-all duration-300">
                  <FileText className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold text-foreground">InvoiceGen</span>
              </div>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/features">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-medium">Features</span>
              </Link>
              <Link href="/pricing">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-medium">Pricing</span>
              </Link>
              <Link href="/generator">
                <Button className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/90 hover:to-primary/80 shadow-lg hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 hover:scale-105 px-6 py-3">
                  Create Invoice
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl"></div>
        
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20">
            <Zap className="h-4 w-4 mr-2" />
            Trusted by 10,000+ freelancers
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-bold text-foreground mb-8 leading-tight">
            Beautiful invoices in
            <span className="block bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"> seconds</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Lightning-fast invoice generator for freelancers and creatives. 
            Create professional PDFs without the complexity of full accounting software.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/generator">
              <Button size="lg" className="text-lg px-10 py-7 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 shadow-xl shadow-primary/25 transition-all duration-300 hover:scale-105">
                <Zap className="mr-2 h-5 w-5" />
                Start Creating
              </Button>
            </Link>
            <Link href="/generator">
              <Button variant="outline" size="lg" className="text-lg px-10 py-7 border-2 hover:bg-primary/5 transition-all duration-300 hover:scale-105">
                <Download className="mr-2 h-5 w-5" />
                Try Demo
              </Button>
            </Link>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex justify-center items-center space-x-8 mt-16 opacity-60">
            <div className="text-sm font-medium">No sign-up required</div>
            <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
            <div className="text-sm font-medium">GDPR compliant</div>
            <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
            <div className="text-sm font-medium">Free forever</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/20 to-muted/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Why thousands choose us
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Built for speed, designed for
              <span className="text-primary"> excellence</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every feature crafted with your workflow in mind
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <Card className="text-center border-0 shadow-xl bg-gradient-to-br from-card to-card/80 hover:shadow-2xl transition-all duration-500 hover:scale-105 group">
              <CardHeader className="pb-6">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/25 transition-all duration-300">
                  <Zap className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl font-semibold">Lightning Fast</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Generate professional invoices in under 30 seconds. No complex setup, no learning curve.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-xl bg-gradient-to-br from-card to-card/80 hover:shadow-2xl transition-all duration-500 hover:scale-105 group">
              <CardHeader className="pb-6">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/25 transition-all duration-300">
                  <Shield className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl font-semibold">Privacy First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Start creating immediately. No sign-ups, no personal data required. Your privacy matters.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-xl bg-gradient-to-br from-card to-card/80 hover:shadow-2xl transition-all duration-500 hover:scale-105 group">
              <CardHeader className="pb-6">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/25 transition-all duration-300">
                  <Download className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl font-semibold">Professional PDFs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  High-quality PDFs generated instantly in your browser. Print or email ready.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Loved by professionals
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Join thousands of satisfied users
            </h2>
          </div>
          
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-card via-card to-card/80 p-8 sm:p-12">
            <div className="text-center">
              <div className="flex justify-center items-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current drop-shadow-sm" />
                ))}
              </div>
              <blockquote className="text-2xl sm:text-3xl text-foreground font-medium mb-8 leading-relaxed">
                "Finally, an invoice generator that doesn't make me jump through hoops. 
                Simple, fast, and exactly what I needed as a freelancer."
              </blockquote>
              <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-semibold">SC</span>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground">Sarah Chen</p>
                  <p className="text-sm text-muted-foreground">Freelance Designer</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-white/10"></div>
        
        <div className="relative max-w-5xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            Ready to create your first invoice?
          </h2>
          <p className="text-xl sm:text-2xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed">
            Join thousands of freelancers who've simplified their invoicing workflow
          </p>
          <Link href="/generator">
            <Button size="lg" variant="secondary" className="text-lg px-12 py-8 bg-white text-primary hover:bg-white/90 shadow-2xl hover:shadow-white/25 transition-all duration-300 hover:scale-105 font-semibold">
              <Clock className="mr-3 h-6 w-6" />
              Create Invoice Now
            </Button>
          </Link>
          
          {/* Trust badges */}
          <div className="flex justify-center items-center space-x-8 mt-12 opacity-80">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span className="text-sm font-medium">Secure</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5" />
              <span className="text-sm font-medium">Instant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5" />
              <span className="text-sm font-medium">Professional</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <FileText className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-sm text-muted-foreground">© 2024 InvoiceGen. Simple invoicing for creatives.</span>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/features">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Features</span>
              </Link>
              <Link href="/pricing">
                <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Pricing</span>
              </Link>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}