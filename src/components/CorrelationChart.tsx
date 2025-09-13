import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const correlationData = [
  { x: 20, y: 15, pollutant: "PM2.5-PM10", size: 120 },
  { x: 35, y: 25, pollutant: "PM2.5-NO2", size: 80 },
  { x: 50, y: 40, pollutant: "PM2.5-O3", size: 100 },
  { x: 25, y: 45, pollutant: "PM10-NO2", size: 60 },
  { x: 40, y: 30, pollutant: "PM10-O3", size: 90 },
  { x: 60, y: 20, pollutant: "NO2-O3", size: 70 }
];

const pollutantColors = {
  "PM2.5-PM10": "hsl(var(--chart-1))",
  "PM2.5-NO2": "hsl(var(--chart-2))", 
  "PM2.5-O3": "hsl(var(--chart-3))",
  "PM10-NO2": "hsl(var(--chart-4))",
  "PM10-O3": "hsl(var(--chart-5))",
  "NO2-O3": "hsl(var(--chart-1))"
};

export const CorrelationChart = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Pollutant Correlations</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-wrap gap-2">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-chart-1"></div>
            <span className="text-xs">PM2.5-PM10</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-chart-2"></div>
            <span className="text-xs">PM2.5-NO2</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-chart-3"></div>
            <span className="text-xs">PM2.5-O3</span>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={200}>
          <ScatterChart data={correlationData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis 
              dataKey="x"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#666' }}
            />
            <YAxis 
              dataKey="y"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#666' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #ccc',
                borderRadius: '6px'
              }}
              formatter={(value, name) => [value, name]}
            />
            {Object.keys(pollutantColors).map((pollutant, index) => (
              <Scatter
                key={pollutant}
                dataKey="size"
                data={correlationData.filter(d => d.pollutant === pollutant)}
                fill={pollutantColors[pollutant as keyof typeof pollutantColors]}
              />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};