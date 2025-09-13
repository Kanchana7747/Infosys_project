import { DataControls } from "@/components/DataControls";
import { TimeSeriesChart } from "@/components/TimeSeriesChart";
import { StatisticalSummary } from "@/components/StatisticalSummary";
import { CorrelationChart } from "@/components/CorrelationChart";
import { DistributionChart } from "@/components/DistributionChart";
import PollutantAnalysis from "@/components/PollutantAnalysis";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card px-6 py-4">
        <h1 className="text-2xl font-bold text-foreground">Air Quality Data Explorer</h1>
        <p className="text-sm text-muted-foreground mt-1">Milestone 1: Working Application (Weeks 1-2)</p>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-80 border-r bg-card p-6">
          <DataControls />
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Time Series Chart */}
            <div className="col-span-1">
              <TimeSeriesChart />
            </div>

            {/* Correlation Chart */}
            <div className="col-span-1">
              <CorrelationChart />
            </div>

            {/* Statistical Summary */}
            <div className="col-span-1">
              <StatisticalSummary />
            </div>

            {/* Distribution Analysis */}
            <div className="col-span-1">
              <DistributionChart />
            </div>

            {/* Pollutant Analysis */}
            <div className="col-span-2 mt-6">
              <h2 className="text-xl font-semibold mb-4">Pollutant Analysis</h2>
              <PollutantAnalysis />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;