"use client";

import { memo } from "react";
import { 
  RadialBarChart, 
  RadialBar, 
  ResponsiveContainer, 
  Tooltip,
  PolarAngleAxis
} from "recharts";
import { motion } from "framer-motion";

const CustomTooltip = memo(({ active, payload }) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    const percentage = ((item.value / 24) * 100).toFixed(1);
    return (
      <motion.div
        initial={{ opacity: 0, y: 5, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="bg-card border border-border rounded-lg p-4 shadow-xl backdrop-blur-md"
      >
        <div className="flex items-center gap-2 mb-2">
          <div 
            className="w-2.5 h-2.5 rounded-full" 
            style={{ backgroundColor: item.fill }} 
          />
          <p className="font-semibold text-foreground text-[13px]">{item.name}</p>
        </div>
        <div className="flex items-baseline gap-1.5">
          <p className="text-foreground font-serif font-bold text-2xl tracking-tight">{item.value}h</p>
          <p className="text-muted-foreground text-[10px] font-semibold uppercase tracking-wider">{percentage}%</p>
        </div>
      </motion.div>
    );
  }
  return null;
});

CustomTooltip.displayName = "CustomTooltip";

const TimeChart = ({ timeData, analysis }) => {
  const data = [
    {
      name: "Waste",
      value: parseFloat(analysis.waste.toFixed(1)),
      fill: "hsl(var(--danger))",
    },
    {
      name: "Neutral",
      value: parseFloat(analysis.neutral.toFixed(1)),
      fill: "hsl(var(--accent))",
    },
    {
      name: "Focus",
      value: parseFloat(analysis.productive.toFixed(1)),
      fill: "hsl(var(--primary))",
    },
  ];

  return (
    <div className="p-8 lg:p-10 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <span className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-wider">Momentum Cycle</span>
      </div>

      <div className="flex-1 min-h-[300px] relative flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart 
            cx="50%" 
            cy="50%" 
            innerRadius="30%" 
            outerRadius="100%" 
            barSize={12} 
            data={data}
            startAngle={90}
            endAngle={450}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 24]}
              tick={false}
            />
            <RadialBar
              minAngle={15}
              background={{ fill: "hsl(var(--muted))", opacity: 0.5 }}
              clockWise
              dataKey="value"
              cornerRadius={10}
              animationDuration={1200}
            />
            <Tooltip content={<CustomTooltip />} cursor={false} />
          </RadialBarChart>
        </ResponsiveContainer>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
           <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-[0.2em] mb-1">Cycle</span>
           <span className="text-4xl font-serif font-bold tracking-tight">24<span className="text-primary text-xl opacity-80">h</span></span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-6">
        {data.slice().reverse().map((item) => (
          <div key={item.name} className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <div 
                className="w-2 h-2 rounded-full" 
                style={{ backgroundColor: item.fill }} 
              />
              <span className="text-[11px] font-semibold text-muted-foreground/60 uppercase tracking-wide">
                {item.name}
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-serif font-bold tracking-tight">
                {item.value}
              </span>
              <span className="text-[10px] font-semibold text-muted-foreground opacity-30">h</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(TimeChart);
