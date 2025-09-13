import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  {
    label: "Mean (μg/m³)",
    value: "42.3",
    position: "top-left"
  },
  {
    label: "Median (μg/m³)",
    value: "38.7",
    position: "top-right"  
  },
  {
    label: "Max (μg/m³)",
    value: "125.6",
    position: "middle-left"
  },
  {
    label: "Min (μg/m³)",
    value: "8.2",
    position: "middle-right"
  },
  {
    label: "Std Dev",
    value: "18.4",
    position: "bottom-left"
  },
  {
    label: "Data Points",
    value: "1,248",
    position: "bottom-right"
  }
];

export const StatisticalSummary = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Statistical Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl font-bold text-chart-1 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};