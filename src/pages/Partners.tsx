import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, TrendingUp, Megaphone, CheckCircle2 } from "lucide-react";

export default function Partners() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="mb-16 text-center">
          <h1 className="text-5xl font-bold mb-4 gradient-text">Partner With Us</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join us in revolutionizing urban air quality. Multiple partnership opportunities available.
          </p>
        </div>

        {/* Three Partnership Types */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <Card className="glass hover-lift">
            <CardHeader className="text-center">
              <Building2 className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl">City Governments</CardTitle>
              <CardDescription>Public-Private Partnership Model</CardDescription>
            </CardHeader>
            <CardContent>
              <h4 className="font-bold mb-3 text-primary">Benefits:</h4>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Zero upfront infrastructure cost</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Proven AQI improvement metrics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Revenue from ad space</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Real-time environmental data</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Public awareness campaigns</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Smart city infrastructure</span>
                </li>
              </ul>
              <Button className="w-full gradient-bg">Schedule Demo</Button>
            </CardContent>
          </Card>

          <Card className="glass hover-lift border-2 border-primary">
            <CardHeader className="text-center">
              <Megaphone className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl">Advertisers</CardTitle>
              <CardDescription>Premium Digital Outdoor Advertising</CardDescription>
            </CardHeader>
            <CardContent>
              <h4 className="font-bold mb-3 text-primary">Benefits:</h4>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>High-traffic urban locations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>32" LED display with analytics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Dynamic content scheduling</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Brand association with sustainability</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Real-time impression tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Flexible pricing packages</span>
                </li>
              </ul>
              <Button className="w-full gradient-bg">View Ad Packages</Button>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardHeader className="text-center">
              <TrendingUp className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl">Investors</CardTitle>
              <CardDescription>High-Growth Green Tech Opportunity</CardDescription>
            </CardHeader>
            <CardContent>
              <h4 className="font-bold mb-3 text-primary">Benefits:</h4>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Scalable business model</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Multiple revenue streams</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Carbon credit potential</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Strong social impact</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Government incentives eligible</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Proven pilot deployments</span>
                </li>
              </ul>
              <Button className="w-full gradient-bg">Investment Deck</Button>
            </CardContent>
          </Card>
        </div>

        {/* Current Partners */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Partners</h2>
          <Card className="glass">
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60 hover:opacity-100 transition-opacity">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="w-32 h-20 bg-muted rounded-lg flex items-center justify-center">
                    <span className="text-sm text-muted-foreground">Partner {i}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="glass bg-primary/5 border-primary/20">
            <CardContent className="pt-12 pb-12">
              <h2 className="text-4xl font-bold mb-4">Ready to Make an Impact?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Whether you're a city official, brand marketer, or impact investor, we have the right partnership model for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="gradient-bg">Schedule a Consultation</Button>
                <Button size="lg" variant="outline">Download Partnership Guide</Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}
