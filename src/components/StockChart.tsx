import { useState } from "react";
import { chartData } from "@/data/dummyData";

export default function StockChart() {
  const [timeRange, setTimeRange] = useState("Last 30 Days");
  const maxVal = Math.max(...chartData);

  return (
    <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-2xl p-4 sm:p-6 premium-shadow border border-outline-variant/10 relative overflow-hidden h-[350px] sm:h-[400px] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h4 className="text-lg font-medium text-primary-container">
            Stock Movement Trends
          </h4>
          <p className="text-on-surface-variant text-sm">
            Daily inbound vs outbound volume
          </p>
        </div>
        <select
          className="bg-surface-container-low border-none rounded-lg text-[12px] font-medium tracking-[0.02em] px-4 py-2 focus:ring-2 focus:ring-secondary/20 outline-none cursor-pointer"
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
        >
          <option>Last 30 Days</option>
          <option>Last 7 Days</option>
          <option>Quarterly</option>
        </select>
      </div>

      {/* Chart Bars */}
      <div className="relative w-full flex-1 flex items-end justify-between gap-2">
        <div className="w-full absolute bottom-0 h-[1px] bg-outline-variant/30"></div>
        {chartData.map((value, index) => (
          <div
            key={index}
            className="flex-1 bg-secondary/10 rounded-t-lg relative group transition-all duration-300 hover:bg-secondary/25 cursor-pointer"
            style={{ height: `${(value / maxVal) * 100}%` }}
          >
            <div className="absolute inset-0 bg-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
            {/* Tooltip */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-primary text-on-primary text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
              {value} units
            </div>
          </div>
        ))}
      </div>

      {/* X-Axis Labels */}
      <div className="mt-4 flex justify-between text-[11px] font-semibold tracking-[0.05em] text-outline px-2">
        <span>Oct 01</span>
        <span>Oct 08</span>
        <span>Oct 15</span>
        <span>Oct 22</span>
        <span>Oct 29</span>
      </div>
    </div>
  );
}
