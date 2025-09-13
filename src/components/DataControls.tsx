import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Filter } from "lucide-react";

export const DataControls = () => {
  const pollutants = [
    { id: "pm25", label: "PM2.5", checked: true },
    { id: "pm10", label: "PM10", checked: true },
    { id: "no2", label: "NO2", checked: false },
    { id: "o3", label: "O3", checked: false },
    { id: "so2", label: "SO2", checked: false },
    { id: "co", label: "CO", checked: false },
  ];

  return (
    <div className="space-y-6">
      {/* Data Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-foreground flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Data Controls
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Location</label>
            <Select defaultValue="downtown">
              <SelectTrigger>
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="downtown">Downtown Station</SelectItem>
                <SelectItem value="north">North Station</SelectItem>
                <SelectItem value="south">South Station</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Time Range</label>
            <Select defaultValue="24h">
              <SelectTrigger>
                <SelectValue placeholder="Select time range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24 Hours</SelectItem>
                <SelectItem value="7d">Last 7 Days</SelectItem>
                <SelectItem value="30d">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Pollutants */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-foreground">Pollutants</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {pollutants.map((pollutant) => (
            <div key={pollutant.id} className="flex items-center space-x-2">
              <Checkbox
                id={pollutant.id}
                defaultChecked={pollutant.checked}
                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <label
                htmlFor={pollutant.id}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {pollutant.label}
              </label>
            </div>
          ))}
          
          <Button className="w-full mt-4 bg-success hover:bg-success/90">
            <Filter className="h-4 w-4 mr-2" />
            Apply Filters
          </Button>
        </CardContent>
      </Card>

      {/* Data Quality */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-foreground">Data Quality</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Completeness:</span>
              <span className="font-medium">92%</span>
            </div>
            <Progress value={92} className="h-2" />
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Validity:</span>
              <span className="font-medium">87%</span>
            </div>
            <Progress value={87} className="h-2" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};