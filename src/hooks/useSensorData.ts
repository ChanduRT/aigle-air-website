import { useState, useEffect } from 'react';

export interface SensorData {
  temperature: number;
  lightIntensity: number;
  co2InjectionRate: number;
  o2Rate: number;
  pm25Rate: number;
  timestamp: number;
}

export const useSensorData = () => {
  const [currentData, setCurrentData] = useState<SensorData>({
    temperature: 25,
    lightIntensity: 5000,
    co2InjectionRate: 400,
    o2Rate: 21,
    pm25Rate: 150,
    timestamp: Date.now(),
  });

  const [historicalData, setHistoricalData] = useState<SensorData[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const cyclePosition = (now / 1000) % 35; // 35 second cycle
      
      // CO2 goes up for 10 seconds, then down for 15-20 seconds, with random fluctuation
      let co2Trend = 0;
      if (cyclePosition < 10) {
        co2Trend = 50; // Rising
      } else if (cyclePosition < 30) {
        co2Trend = -70; // Falling
      } else {
        co2Trend = 0; // Stable
      }

      const newData: SensorData = {
        temperature: 25 + Math.random() * 3 - 1.5,
        lightIntensity: 5000 + Math.random() * 1000 - 500,
        co2InjectionRate: Math.max(350, Math.min(500, currentData.co2InjectionRate + co2Trend + (Math.random() * 30 - 15))),
        o2Rate: 21 + Math.random() * 0.5 - 0.25,
        pm25Rate: Math.max(50, Math.min(200, currentData.pm25Rate + (Math.random() * 20 - 12))),
        timestamp: now,
      };

      setCurrentData(newData);
      
      setHistoricalData(prev => {
        const updated = [...prev, newData];
        // Keep last 60 data points (10 minutes at 10 second intervals)
        return updated.slice(-60);
      });
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [currentData]);

  return { currentData, historicalData };
};

