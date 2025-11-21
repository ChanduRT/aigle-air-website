import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Wind,
  Leaf,
  Activity,
  Gauge,
  Users,
  Building2,
  TrendingUp,
  Smartphone,
  ChevronRight,
  Play,
  ArrowRight,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import kioskMvp from "@/assets/kiosk-mvp.png";
import { useEffect, useState } from "react";

const Home = () => {
  const [counters, setCounters] = useState({
    co2: 0,
    pm25: 0,
    cities: 0,
    lives: 0,
  });

  // Animated counters
  useEffect(() => {
    const targets = { co2: 12500, pm25: 8750, cities: 15, lives: 250000 };
    const duration = 2000;
    const steps = 60;
    const increment = duration / steps;

    let current = { co2: 0, pm25: 0, cities: 0, lives: 0 };
    const timer = setInterval(() => {
      let complete = true;
      Object.keys(targets).forEach((key) => {
        if (current[key as keyof typeof current] < targets[key as keyof typeof targets]) {
          current[key as keyof typeof current] += Math.ceil(
            targets[key as keyof typeof targets] / steps
          );
          if (current[key as keyof typeof current] > targets[key as keyof typeof targets]) {
            current[key as keyof typeof current] = targets[key as keyof typeof targets];
          }
          complete = false;
        }
      });
      setCounters({ ...current });
      if (complete) clearInterval(timer);
    }, increment);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: Activity,
      title: "Smart Monitoring",
      description: "Real-time AQI tracking with IoT sensors and advanced analytics for data-driven decisions",
      link: "/technology",
    },
    {
      icon: Leaf,
      title: "Carbon Reduction",
      description: "Microalgae bioreactors capture CO₂ and filter PM2.5, cleaning air naturally and efficiently",
      link: "/impact",
    },
    {
      icon: Smartphone,
      title: "Digital Engagement",
      description: "LED displays for public awareness and revenue generation through advertising partnerships",
      link: "/partners",
    },
  ];

  const partners = [
    "TechCorp", "GreenFund", "UrbanGov", "EcoVentures", "SmartCity", "CleanAir", "FutureTech", "GreenTech"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-6 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                🌱 Revolutionizing Urban Air Quality
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
                Transforming Urban Air Quality with{" "}
                <span className="gradient-text">Smart Microalgae Kiosks</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Harnessing nature's power and cutting-edge technology to combat air pollution in
                Indian cities. Real-time monitoring, carbon capture, and community engagement.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 justify-center mb-12">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-algae-green to-primary hover:shadow-glow"
                  asChild
                >
                  <Link to="/monitor">
                    Monitor Air Quality <ChevronRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/partners">Partner With Us</Link>
                </Button>
                <Button size="lg" variant="ghost" asChild>
                  <Link to="/dashboard">View Dashboard</Link>
                </Button>
              </div>
            </div>

            {/* MVP Image - Centered and Smaller */}
            <div className="flex justify-center">
              <div className="relative max-w-md mx-auto">
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-algae-green/20 rounded-2xl blur-2xl opacity-50" />
                <img
                  src={kioskMvp}
                  alt="Aigle Air Smart Kiosk MVP"
                  className="relative z-10 w-full rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Wind className="h-10 w-10 mx-auto mb-3 text-primary" />
                <div className="text-3xl font-heading font-bold text-foreground mb-1">
                  {counters.co2.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">kg CO₂ Reduced</div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Gauge className="h-10 w-10 mx-auto mb-3 text-primary" />
                <div className="text-3xl font-heading font-bold text-foreground mb-1">
                  {counters.pm25.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">kg PM2.5 Filtered</div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Building2 className="h-10 w-10 mx-auto mb-3 text-primary" />
                <div className="text-3xl font-heading font-bold text-foreground mb-1">
                  {counters.cities}
                </div>
                <div className="text-sm text-muted-foreground">Cities Deployed</div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Users className="h-10 w-10 mx-auto mb-3 text-primary" />
                <div className="text-3xl font-heading font-bold text-foreground mb-1">
                  {counters.lives.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Lives Impacted</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground uppercase tracking-wider mb-8">
            Trusted by Leading Organizations
          </p>
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {partners.map((partner, idx) => (
              <div
                key={idx}
                className="px-6 py-3 rounded-lg bg-muted/50 hover:bg-primary/5 transition-colors"
              >
                <span className="text-lg font-semibold text-muted-foreground hover:text-primary transition-colors">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <Badge className="mb-4 bg-primary/10 text-primary">Our Solutions</Badge>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Three Pillars of <span className="gradient-text">Clean Air Innovation</span>
            </h2>
            <p className="text-muted-foreground">
              Our integrated approach combines technology, natural solutions, and community engagement.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="group hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-bold mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">{feature.description}</p>
                    <Link
                      to={feature.link}
                      className="inline-flex items-center text-primary text-sm font-medium hover:gap-2 transition-all"
                    >
                      Learn More <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-primary/10 text-primary">See It In Action</Badge>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">
                How Our <span className="gradient-text">Smart Kiosks</span> Work
              </h2>
              <p className="text-muted-foreground">
                Watch how we're transforming urban air quality with innovative microalgae technology
              </p>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg group cursor-pointer">
              <img
                src={kioskMvp}
                alt="Video thumbnail"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="h-8 w-8 text-primary ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="py-16 bg-gradient-to-r from-primary to-algae-green">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Clean Your City's Air?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join us in creating healthier, more sustainable urban environments.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
              asChild
            >
              <Link to="/partners">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              asChild
            >
              <Link to="/technology">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
