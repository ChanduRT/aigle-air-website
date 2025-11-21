import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Droplets, Zap, Wifi, Monitor, Wind, Leaf } from "lucide-react";

const experimentCO2Data = [
  { time: '0h', ppm: 2800 },
  { time: '1h', ppm: 2200 },
  { time: '2h', ppm: 1600 },
  { time: '3h', ppm: 1100 },
  { time: '4h', ppm: 700 },
  { time: '5h', ppm: 450 },
];

const experimentPM25Data = [
  { time: '0min', aqi: 250 },
  { time: '2min', aqi: 210 },
  { time: '4min', aqi: 165 },
  { time: '6min', aqi: 130 },
  { time: '8min', aqi: 100 },
  { time: '10min', aqi: 80 },
];

export default function Technology() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        {/* Hero Section */}
        <div className="mb-16 text-center">
          <h1 className="text-5xl font-bold mb-4 gradient-text">Our Technology</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Revolutionary microalgae-based air purification system powered by advanced IoT and bioreactor technology
          </p>
        </div>

        {/* Interactive Kiosk Explainer */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">Interactive Kiosk Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="glass hover-lift cursor-pointer">
              <CardHeader>
                <Droplets className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Bioreactor Chamber</CardTitle>
                <CardDescription>30L cultivation tank with live microalgae cultures</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Advanced photobioreactor system maintaining optimal conditions for algae growth and CO₂ absorption
                </p>
              </CardContent>
            </Card>

            <Card className="glass hover-lift cursor-pointer">
              <CardHeader>
                <Zap className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Solar Power System</CardTitle>
                <CardDescription>100% renewable energy powered</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Integrated solar panels provide sustainable power for pumps, LED display, and monitoring systems
                </p>
              </CardContent>
            </Card>

            <Card className="glass hover-lift cursor-pointer">
              <CardHeader>
                <Wifi className="h-12 w-12 text-primary mb-4" />
                <CardTitle>IoT Sensor Network</CardTitle>
                <CardDescription>Real-time environmental monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  ESP32-based sensors track CO₂, PM2.5, O₂, temperature, and light intensity with cloud connectivity
                </p>
              </CardContent>
            </Card>

            <Card className="glass hover-lift cursor-pointer">
              <CardHeader>
                <Monitor className="h-12 w-12 text-primary mb-4" />
                <CardTitle>LED Display Panel</CardTitle>
                <CardDescription>Dynamic content showcase</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  High-brightness LED screen for public information, advertisements, and real-time air quality data
                </p>
              </CardContent>
            </Card>

            <Card className="glass hover-lift cursor-pointer">
              <CardHeader>
                <Wind className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Air Circulation System</CardTitle>
                <CardDescription>Optimized airflow management</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Strategic intake and output vents ensuring maximum air processing efficiency through algae chambers
                </p>
              </CardContent>
            </Card>

            <Card className="glass hover-lift cursor-pointer">
              <CardHeader>
                <Leaf className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Algae Cultivation</CardTitle>
                <CardDescription>Chlorella & Spirulina species</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Specially selected microalgae strains optimized for CO₂ absorption and biomass production
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
          <div className="relative">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {[
                { step: 1, title: "Air Intake", desc: "Polluted air drawn through intake vents" },
                { step: 2, title: "Filtration", desc: "Pre-filtration removes large particles" },
                { step: 3, title: "Algae Processing", desc: "Microalgae absorb CO₂ and pollutants" },
                { step: 4, title: "Oxygenation", desc: "Photosynthesis produces clean oxygen" },
                { step: 5, title: "Clean Output", desc: "Purified air released back to environment" },
              ].map((item, i) => (
                <div key={i} className="flex-1 text-center animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">{item.step}</span>
                  </div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experiment Results */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">Proven Experimental Results</h2>
          <Tabs defaultValue="co2" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="co2">CO₂ Reduction</TabsTrigger>
              <TabsTrigger value="pm25">PM2.5 Reduction</TabsTrigger>
            </TabsList>
            
            <TabsContent value="co2" className="mt-8">
              <Card className="glass">
                <CardHeader>
                  <CardTitle>CO₂ Reduction in 30L Tank</CardTitle>
                  <CardDescription>2800 ppm reduced to 450 ppm in just 5 hours</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={experimentCO2Data}>
                      <defs>
                        <linearGradient id="co2Gradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: 'CO₂ (ppm)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }} 
                      />
                      <Legend />
                      <Line type="monotone" dataKey="ppm" stroke="hsl(var(--chart-1))" strokeWidth={3} fill="url(#co2Gradient)" name="CO₂ Level" />
                    </LineChart>
                  </ResponsiveContainer>
                  <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-3xl font-bold text-destructive">2800</div>
                      <div className="text-sm text-muted-foreground">Initial CO₂ (ppm)</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-primary">84%</div>
                      <div className="text-sm text-muted-foreground">Reduction Rate</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-green-500">450</div>
                      <div className="text-sm text-muted-foreground">Final CO₂ (ppm)</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pm25" className="mt-8">
              <Card className="glass">
                <CardHeader>
                  <CardTitle>PM2.5 & AQI Improvement</CardTitle>
                  <CardDescription>AQI dropped from 250 (Very Unhealthy) to 80 (Moderate) in 10 minutes</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={experimentPM25Data}>
                      <defs>
                        <linearGradient id="pm25Gradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: 'AQI', angle: -90, position: 'insideLeft' }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }} 
                      />
                      <Legend />
                      <Line type="monotone" dataKey="aqi" stroke="hsl(var(--chart-2))" strokeWidth={3} fill="url(#pm25Gradient)" name="AQI Value" />
                    </LineChart>
                  </ResponsiveContainer>
                  <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-3xl font-bold text-destructive">250</div>
                      <div className="text-sm text-muted-foreground">Initial AQI</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-primary">68%</div>
                      <div className="text-sm text-muted-foreground">Improvement</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-green-500">80</div>
                      <div className="text-sm text-muted-foreground">Final AQI</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Technical Specifications */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">Technical Specifications</h2>
          <Card className="glass">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-lg mb-4 text-primary">Physical Dimensions</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span>Height:</span><span className="font-medium">2.5 meters</span></li>
                    <li className="flex justify-between"><span>Width:</span><span className="font-medium">1.2 meters</span></li>
                    <li className="flex justify-between"><span>Depth:</span><span className="font-medium">0.8 meters</span></li>
                    <li className="flex justify-between"><span>Weight:</span><span className="font-medium">350 kg</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-4 text-primary">Performance Metrics</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span>CO₂ Capture Rate:</span><span className="font-medium">2 kg/day</span></li>
                    <li className="flex justify-between"><span>Air Processing:</span><span className="font-medium">500 m³/day</span></li>
                    <li className="flex justify-between"><span>O₂ Production:</span><span className="font-medium">1.5 kg/day</span></li>
                    <li className="flex justify-between"><span>PM2.5 Filtration:</span><span className="font-medium">85% efficiency</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-4 text-primary">Power & Energy</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span>Power Source:</span><span className="font-medium">100% Solar</span></li>
                    <li className="flex justify-between"><span>Solar Capacity:</span><span className="font-medium">500W panels</span></li>
                    <li className="flex justify-between"><span>Battery Backup:</span><span className="font-medium">24 hours</span></li>
                    <li className="flex justify-between"><span>Power Consumption:</span><span className="font-medium">150W average</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-4 text-primary">Smart Features</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span>Connectivity:</span><span className="font-medium">4G LTE + WiFi</span></li>
                    <li className="flex justify-between"><span>Sensors:</span><span className="font-medium">7 environmental</span></li>
                    <li className="flex justify-between"><span>Display:</span><span className="font-medium">32" LED Screen</span></li>
                    <li className="flex justify-between"><span>Remote Control:</span><span className="font-medium">Cloud-based</span></li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}
