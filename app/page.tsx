'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from "@/hooks/use-toast"
import Image from 'next/image'

export default function Home() {
  const { toast } = useToast()
  
  const showComingSoon = () => {
    toast({
      title: "Coming Soon",
      description: "Our online store will be launching soon. Stay tuned!",
    })
  }

  return (
    <div className="min-h-full">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/chocolate-hero.jpg" 
            alt="Premium Dark Chocolate" 
            fill 
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-background/30"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              d4rk
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 max-w-2xl mx-auto mb-10">
            Premium dark chocolate crafted with passion and precision
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90"
              onClick={showComingSoon}
            >
              Shop Collection
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 border-2"
              onClick={showComingSoon}
            >
              Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Collection</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our handcrafted chocolate creations
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-64">
              <Image 
                src="/images/chocolate-truffles.jpg" 
                alt="Dark Chocolate Truffles" 
                fill 
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle>Dark Truffles</CardTitle>
              <CardDescription>Premium dark chocolate truffles with exotic flavors</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={showComingSoon}>Coming Soon</Button>
            </CardContent>
          </Card>
          
          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-64">
              <Image 
                src="/images/chocolate-process.jpg" 
                alt="Artisan Chocolate Bars" 
                fill 
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle>Artisan Bars</CardTitle>
              <CardDescription>Handcrafted dark chocolate bars with unique origins</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={showComingSoon}>Coming Soon</Button>
            </CardContent>
          </Card>
          
          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-64 bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
              <span className="text-5xl font-bold text-primary-foreground">d4rk</span>
            </div>
            <CardHeader>
              <CardTitle>Gift Boxes</CardTitle>
              <CardDescription>Elegant gift boxes perfect for any occasion</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" onClick={showComingSoon}>Coming Soon</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-secondary/20 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The d4rk Difference</h2>
            <p className="text-xl text-muted-foreground mb-12">
              We craft exceptional dark chocolate using only the finest ingredients and time-honored techniques
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6">
                <div className="text-5xl mb-4">🍫</div>
                <h3 className="text-xl font-semibold mb-2">Premium Ingredients</h3>
                <p className="text-muted-foreground">
                  Sourced from the finest cacao beans around the world
                </p>
              </div>
              
              <div className="p-6">
                <div className="text-5xl mb-4">👨‍🍳</div>
                <h3 className="text-xl font-semibold mb-2">Artisan Craftsmanship</h3>
                <p className="text-muted-foreground">
                  Handcrafted in small batches for exceptional quality
                </p>
              </div>
              
              <div className="p-6">
                <div className="text-5xl mb-4">💚</div>
                <h3 className="text-xl font-semibold mb-2">Sustainable Practices</h3>
                <p className="text-muted-foreground">
                  Committed to ethical sourcing and environmental responsibility
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Chocolate Journey</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Subscribe to our newsletter for exclusive offers and chocolate news
        </p>
        <div className="max-w-md mx-auto flex gap-2">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 px-4 py-3 rounded-md border border-input bg-background"
          />
          <Button onClick={showComingSoon}>Subscribe</Button>
        </div>
      </section>
    </div>
  )
}
