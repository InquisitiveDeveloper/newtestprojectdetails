import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { ShoppingBasket, Truck, Clock, Leaf, ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <ShoppingBasket className="h-6 w-6" />
            <span>FreshCart</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#categories" className="hover:text-primary transition-colors">Categories</a>
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
            <Button>Get Started</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80">
                New: Same-day delivery in your area
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight lg:text-7xl text-foreground">
                Groceries delivered in <span className="text-primary">minutes</span>.
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Fresh produce, local favorites, and daily essentials at your doorstep. No hidden fees, just fresh food.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="w-full sm:w-auto text-lg h-12 px-8 gap-2">
                  Start Shopping <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-12 px-8">
                  View Weekly Deals
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="categories" className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold tracking-tight mb-10 text-center">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['Fruits & Vegetables', 'Meat & Seafood', 'Dairy & Eggs', 'Bakery', 'Pantry Staples', 'Beverages', 'Frozen Foods', 'Household Essentials'].map((category) => (
                <div key={category} className="group relative overflow-hidden rounded-xl border bg-card p-6 hover:shadow-lg transition-all cursor-pointer text-center hover:border-primary/50">
                  <div className="h-20 w-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                     {/* Placeholder for icon */}
                     <span className="text-2xl font-bold text-primary">{category[0]}</span>
                  </div>
                  <div className="font-semibold group-hover:text-primary transition-colors">{category}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Why Choose FreshCart?</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">We're not just another delivery app. We're your local market, online.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Clock className="h-10 w-10 text-primary" />}
                title="Lightning Fast"
                description="From our store to your door in minutes. Real-time tracking included."
              />
              <FeatureCard 
                icon={<Leaf className="h-10 w-10 text-primary" />}
                title="Always Fresh"
                description="We hand-pick every item. If it's not perfect, we replace it for free."
              />
              <FeatureCard 
                icon={<Truck className="h-10 w-10 text-primary" />}
                title="Free Delivery"
                description="Join FreshCart+ for unlimited free delivery on orders over $35."
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-primary-foreground relative overflow-hidden shadow-2xl">
              <div className="relative z-10 space-y-6">
                <h2 className="text-3xl md:text-5xl font-bold">Ready to get started?</h2>
                <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
                  Get $20 off your first order with code <span className="font-mono font-bold bg-white/20 px-2 py-1 rounded">FRESH20</span>
                </p>
                <Button size="lg" variant="secondary" className="text-primary font-bold h-12 px-8">
                  Claim Offer
                </Button>
              </div>
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">All Products</a></li>
                <li><a href="#" className="hover:text-primary">Fresh Produce</a></li>
                <li><a href="#" className="hover:text-primary">Meat & Seafood</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">About Us</a></li>
                <li><a href="#" className="hover:text-primary">Careers</a></li>
                <li><a href="#" className="hover:text-primary">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Help Center</a></li>
                <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <div className="flex gap-4">
                {/* Social icons placeholders */}
                <div className="h-8 w-8 bg-muted rounded-full"></div>
                <div className="h-8 w-8 bg-muted rounded-full"></div>
                <div className="h-8 w-8 bg-muted rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="text-center text-muted-foreground text-sm border-t pt-8">
            <p>&copy; {new Date().getFullYear()} FreshCart Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-card p-8 rounded-xl border shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
      <div className="mb-4 bg-primary/10 w-fit p-3 rounded-lg">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}