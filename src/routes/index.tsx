import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { ShoppingBasket, Truck, Clock, Leaf } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <ShoppingBasket className="h-6 w-6" />
            <span>FreshCart</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How it Works</a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
            <Button>Get Started</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight lg:text-7xl">
                Groceries delivered in <span className="text-primary">minutes</span>, not hours.
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Experience the freshest produce, locally sourced meats, and pantry staples delivered right to your doorstep with lightning speed.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="w-full sm:w-auto text-lg h-12 px-8">
                  Start Shopping
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-12 px-8">
                  View Weekly Deals
                </Button>
              </div>
            </div>
          </div>
          {/* Decorative background elements could go here */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
        </section>

        {/* Features Grid */}
        <section id="features" className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Why Choose FreshCart?</h2>
              <p className="text-muted-foreground text-lg">We're redefining the grocery shopping experience.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Clock className="h-10 w-10 text-primary" />}
                title="Lightning Fast Delivery"
                description="Get your groceries delivered in as little as 15 minutes. We value your time."
              />
              <FeatureCard 
                icon={<Leaf className="h-10 w-10 text-primary" />}
                title="Farm Fresh Quality"
                description="We partner directly with local farmers to ensure you get the freshest produce possible."
              />
              <FeatureCard 
                icon={<Truck className="h-10 w-10 text-primary" />}
                title="Free Delivery"
                description="Enjoy free delivery on all orders over $35. No hidden fees or subscriptions required."
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-primary-foreground relative overflow-hidden">
              <div className="relative z-10 space-y-6">
                <h2 className="text-3xl md:text-5xl font-bold">Ready to change how you shop?</h2>
                <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
                  Join thousands of happy customers who have switched to FreshCart. Download the app today.
                </p>
                <Button size="lg" variant="secondary" className="text-primary font-bold">
                  Download App
                </Button>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} FreshCart Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-background p-8 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
