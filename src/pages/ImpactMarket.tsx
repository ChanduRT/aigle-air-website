import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Users, DollarSign, MapPin } from "lucide-react";

const aqiData = [
  { city: 'Delhi', before: 245, after: 98 },
  { city: 'Mumbai', before: 178, after: 76 },
  { city: 'Kolkata', before: 210, after: 89 },
  { city: 'Bangalore', before: 156, after: 68 },
  { city: 'Chennai', before: 189, after: 82 },
];

const impactMetrics = [
  { month: 'Jan', co2: 1200, pm25: 450 },
  { month: 'Feb', co2: 2400, pm25: 890 },
  { month: 'Mar', co2: 3800, pm25: 1340 },
  { month: 'Apr', co2: 5200, pm25: 1820 },
  { month: 'May', co2: 6900, pm25: 2450 },
  { month: 'Jun', co2: 8600, pm25: 3100 },
];

const revenueStreams = [
  { name: 'Digital Advertising', value: 45, color: 'hsl(var(--chart-1))' },
  { name: 'Government Contracts', value: 30, color: 'hsl(var(--chart-2))' },
  { name: 'Carbon Credits', value: 15, color: 'hsl(var(--chart-3))' },
  { name: 'Data Analytics', value: 10, color: 'hsl(var(--chart-4))' },
];

const growthProjections = [
  { year: '2024', kiosks: 50, revenue: 2.5 },
  { year: '2025', kiosks: 200, revenue: 12 },
  { year: '2026', kiosks: 500, revenue: 35 },
  { year: '2027', kiosks: 1200, revenue: 85 },
  { year: '2028', kiosks: 2500, revenue: 180 },
];

export default function ImpactMarket() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="mb-16 text-center">
          <h1 className="text-5xl font-bold mb-4 gradient-text">Impact & Market Analysis</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive data on environmental impact, market opportunity, and growth projections
          </p>
        </div>

        {/* Key Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <Card className="glass hover-lift">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total CO₂ Reduced</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">8.6 Tons</div>
              <p className="text-xs text-muted-foreground mt-1">Since deployment</p>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">People Impacted</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">2.4M+</div>
              <p className="text-xs text-muted-foreground mt-1">Daily exposure</p>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Market Size</CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">$850M</div>
              <p className="text-xs text-muted-foreground mt-1">India TAM 2028</p>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Cities Deployed</CardTitle>
              <MapPin className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">5</div>
              <p className="text-xs text-muted-foreground mt-1">25 more planned</p>
            </CardContent>
          </Card>
        </div>

        {/* AQI Improvement Chart */}
        <section className="mb-16">
          <Card className="glass">
            <CardHeader>
              <CardTitle>Air Quality Index Improvement</CardTitle>
              <CardDescription>Before and after Aigle Air kiosk deployment across cities</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={aqiData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="city" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: 'AQI', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="before" fill="hsl(var(--destructive))" name="Before Deployment" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="after" fill="hsl(var(--primary))" name="After Deployment" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Average AQI reduction: <span className="text-primary font-bold text-lg">58%</span> across all deployed cities
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Environmental Impact Trends */}
        <section className="mb-16">
          <Card className="glass">
            <CardHeader>
              <CardTitle>Cumulative Environmental Impact</CardTitle>
              <CardDescription>CO₂ absorbed and PM2.5 filtered over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={impactMetrics}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Legend />
                  <Line type="monotone" dataKey="co2" stroke="hsl(var(--chart-1))" strokeWidth={3} name="CO₂ Absorbed (kg)" />
                  <Line type="monotone" dataKey="pm25" stroke="hsl(var(--chart-2))" strokeWidth={3} name="PM2.5 Filtered (kg)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </section>

        {/* Revenue Streams & Growth */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="glass">
            <CardHeader>
              <CardTitle>Revenue Streams</CardTitle>
              <CardDescription>Diversified income model</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={revenueStreams}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {revenueStreams.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-6 space-y-2">
                {revenueStreams.map((stream, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stream.color }}></div>
                      <span>{stream.name}</span>
                    </div>
                    <span className="font-bold">{stream.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardHeader>
              <CardTitle>5-Year Growth Projections</CardTitle>
              <CardDescription>Kiosk deployment and revenue forecast</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={growthProjections}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
                  <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
                  <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="kiosks" stroke="hsl(var(--chart-1))" strokeWidth={3} name="Kiosks Deployed" />
                  <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="hsl(var(--chart-3))" strokeWidth={3} name="Revenue ($M)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Market Opportunity */}
        <section>
          <Card className="glass">
            <CardHeader>
              <CardTitle>Market Opportunity - India</CardTitle>
              <CardDescription>Air pollution crisis creates massive addressable market</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-destructive mb-2">22/30</div>
                  <p className="text-sm text-muted-foreground">Most polluted cities globally are in India</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">1.2M+</div>
                  <p className="text-sm text-muted-foreground">Annual deaths from air pollution</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-chart-2 mb-2">$95B</div>
                  <p className="text-sm text-muted-foreground">Economic cost annually</p>
                </div>
              </div>
              <div className="mt-8 p-6 bg-primary/10 rounded-lg">
                <h4 className="font-bold mb-3 text-lg">Target Market Segments:</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <span><strong>Smart Cities Program:</strong> 100 cities, $30B+ infrastructure budget</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <span><strong>DOOH Advertising:</strong> $800M market, 25% CAGR</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <span><strong>Carbon Credits:</strong> Voluntary market growing 200% YoY</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <span><strong>ESG Investments:</strong> $35T global AUM focused on sustainability</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}
