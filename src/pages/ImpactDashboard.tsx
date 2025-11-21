import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useSensorData } from "@/hooks/useSensorData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Thermometer, Sun, Wind, Activity, Gauge } from "lucide-react";

export default function ImpactDashboard() {
  const { currentData, historicalData } = useSensorData();

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const chartData = historicalData.map(d => ({
    time: formatTime(d.timestamp),
    pm25: d.pm25Rate.toFixed(1),
    co2: d.co2InjectionRate.toFixed(1),
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4 gradient-text">Live Impact Dashboard</h1>
          <p className="text-xl text-muted-foreground">Real-time environmental sensor data from our kiosks</p>
        </div>

        {/* Current Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          <Card className="glass hover-lift">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Temperature</CardTitle>
              <Thermometer className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{currentData.temperature.toFixed(1)}°C</div>
              <p className="text-xs text-muted-foreground mt-1">Optimal range</p>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Light Intensity</CardTitle>
              <Sun className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{currentData.lightIntensity.toFixed(0)}</div>
              <p className="text-xs text-muted-foreground mt-1">Lux</p>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">CO₂ Level</CardTitle>
              <Wind className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{currentData.co2InjectionRate.toFixed(0)}</div>
              <p className="text-xs text-muted-foreground mt-1">ppm</p>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">O₂ Rate</CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{currentData.o2Rate.toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground mt-1">Oxygen level</p>
            </CardContent>
          </Card>

          <Card className="glass hover-lift">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">PM2.5</CardTitle>
              <Gauge className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{currentData.pm25Rate.toFixed(0)}</div>
              <p className="text-xs text-muted-foreground mt-1">μg/m³</p>
            </CardContent>
          </Card>
        </div>

        {/* Trend Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="glass">
            <CardHeader>
              <CardTitle>PM2.5 Reduction Trend</CardTitle>
              <CardDescription>Last 10 minutes</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorPm25" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area type="monotone" dataKey="pm25" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorPm25)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardHeader>
              <CardTitle>CO₂ Level Trend</CardTitle>
              <CardDescription>Real-time monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Legend />
                  <Line type="monotone" dataKey="co2" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Status Info */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
            <div className="status-pulse w-3 h-3 rounded-full bg-primary"></div>
            <span className="text-sm font-medium">Live Monitoring Active</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
