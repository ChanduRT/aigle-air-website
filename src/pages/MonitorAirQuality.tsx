import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Search, AlertCircle, CheckCircle2, Wind } from "lucide-react";
import { useState } from "react";

const mockLocations = [
  { id: 1, name: "Connaught Place, Delhi", aqi: 156, status: "Unhealthy", color: "text-orange-500" },
  { id: 2, name: "MG Road, Bangalore", aqi: 87, status: "Moderate", color: "text-yellow-500" },
  { id: 3, name: "Marine Drive, Mumbai", aqi: 134, status: "Unhealthy", color: "text-orange-500" },
  { id: 4, name: "Park Street, Kolkata", aqi: 178, status: "Unhealthy", color: "text-red-500" },
  { id: 5, name: "Anna Salai, Chennai", aqi: 92, status: "Moderate", color: "text-yellow-500" },
];

export default function MonitorAirQuality() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState(mockLocations[0]);

  const filteredLocations = mockLocations.filter(loc =>
    loc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getAQIMessage = (aqi: number) => {
    if (aqi <= 50) return { text: "Good - Air quality is satisfactory", icon: CheckCircle2, color: "text-green-500" };
    if (aqi <= 100) return { text: "Moderate - Acceptable air quality", icon: CheckCircle2, color: "text-yellow-500" };
    if (aqi <= 150) return { text: "Unhealthy for Sensitive Groups", icon: AlertCircle, color: "text-orange-500" };
    if (aqi <= 200) return { text: "Unhealthy - Everyone may experience effects", icon: AlertCircle, color: "text-red-500" };
    return { text: "Very Unhealthy - Health alert", icon: AlertCircle, color: "text-purple-500" };
  };

  const aqiInfo = getAQIMessage(selectedLocation.aqi);
  const AQIIcon = aqiInfo.icon;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4 gradient-text">Monitor Air Quality</h1>
          <p className="text-xl text-muted-foreground">Check real-time air quality data from our kiosks across Indian cities</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Location Search & List */}
          <div className="lg:col-span-1">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Select Location</CardTitle>
                <CardDescription>Search for your city</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="space-y-2">
                  {filteredLocations.map((location) => (
                    <button
                      key={location.id}
                      onClick={() => setSelectedLocation(location)}
                      className={`w-full text-left p-4 rounded-lg transition-all ${
                        selectedLocation.id === location.id
                          ? 'bg-primary/20 border-2 border-primary'
                          : 'bg-card hover:bg-accent border border-border'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-2">
                          <MapPin className="h-5 w-5 mt-0.5 text-primary" />
                          <div>
                            <div className="font-medium">{location.name}</div>
                            <div className="text-sm text-muted-foreground mt-1">
                              AQI: <span className={`font-bold ${location.color}`}>{location.aqi}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AQI Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">{selectedLocation.name}</CardTitle>
                    <CardDescription>Live air quality monitoring</CardDescription>
                  </div>
                  <div className="status-pulse w-3 h-3 rounded-full bg-primary"></div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-8">
                  <div className={`text-7xl font-bold mb-2 ${aqiInfo.color}`}>
                    {selectedLocation.aqi}
                  </div>
                  <div className="text-xl text-muted-foreground mb-4">Air Quality Index</div>
                  <div className={`flex items-center justify-center gap-2 ${aqiInfo.color}`}>
                    <AQIIcon className="h-5 w-5" />
                    <span className="font-medium">{aqiInfo.text}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border-2">
                    <CardHeader>
                      <CardTitle className="text-sm">PM2.5</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">34 μg/m³</div>
                      <div className="text-xs text-muted-foreground mt-1">Moderate</div>
                    </CardContent>
                  </Card>

                  <Card className="border-2">
                    <CardHeader>
                      <CardTitle className="text-sm">PM10</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">68 μg/m³</div>
                      <div className="text-xs text-muted-foreground mt-1">Moderate</div>
                    </CardContent>
                  </Card>

                  <Card className="border-2">
                    <CardHeader>
                      <CardTitle className="text-sm">CO₂</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">420 ppm</div>
                      <div className="text-xs text-muted-foreground mt-1">Normal</div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wind className="h-5 w-5 text-primary" />
                  Health Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <span className="text-sm">People with respiratory conditions should limit outdoor activities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <span className="text-sm">Consider wearing N95 masks when outdoors</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <span className="text-sm">Keep windows closed during peak pollution hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <span className="text-sm">Use air purifiers indoors for better air quality</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2">Want Cleaner Air in Your Area?</h3>
                  <p className="text-muted-foreground mb-4">
                    Partner with us to deploy Aigle Air kiosks in your locality
                  </p>
                  <Button size="lg" className="gradient-bg">
                    Request Kiosk Deployment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
