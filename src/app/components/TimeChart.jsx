"use client";

import { 
  RadialBarChart, 
  RadialBar, 
  ResponsiveContainer, 
  Tooltip,
  PolarAngleAxis
} from "recharts";
import { motion } from "framer-motion";
import { Clock, Zap, Trash2, MinusCircle } from "lucide-react";

export default function TimeChart({ timeData, analysis }) {
  // Grouping data by type for the radial chart
  const data = [
    {
      name: "Waste",
      value: parseFloat(analysis.waste.toFixed(1)),
      fill: "#f43f5e", // Red
      icon: Trash2,
    },
    {
      name: "Neutral",
      value: parseFloat(analysis.neutral.toFixed(1)),
      fill: "#f59e0b", // Yellow/Amber
      icon: MinusCircle,
    },
    {
      name: "Productive",
      value: parseFloat(analysis.productive.toFixed(1)),
      fill: "#10b981", // Green
      icon: Zap,
    },
  ];


  const customTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      const percentage = ((item.value / 24) * 100).toFixed(1);
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-background/90 backdrop-blur-xl border border-foreground/10 rounded-xl p-4 shadow-2xl"
        >
          <div className="flex items-center gap-2 mb-2">
            <div 
              className="w-2.5 h-2.5 rounded-full" 
              style={{ backgroundColor: item.fill }} 
            />
            <p className="font-bold text-foreground text-sm">{item.name}</p>
          </div>
          <div className="flex items-baseline gap-1.5">
            <p className="text-foreground font-black text-2xl tracking-tighter">{item.value}h</p>
            <p className="text-slate-500 text-xs font-medium">{percentage}% of your day</p>
          </div>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <motion.div
      className="glass-card p-6 sm:p-8 h-full flex flex-col"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Card Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <Clock size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Time Momentum</h2>
            <p className="text-sm text-slate-400">Circular 24h efficiency check</p>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="flex-1 min-h-[300px] relative flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart 
            cx="50%" 
            cy="50%" 
            innerRadius="30%" 
            outerRadius="100%" 
            barSize={20} 
            data={data}
            startAngle={90}
            endAngle={450}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 24]}
              angleAxisId={0}
              tick={false}
            />
            <RadialBar
              minAngle={15}
              background={{ fill: "hsla(var(--foreground), 0.03)" }}
              clockWise
              dataKey="value"
              cornerRadius={10}
              animationDuration={1500}
              animationEasing="ease-in-out"
            />
            <Tooltip content={customTooltip} cursor={false} />
          </RadialBarChart>
        </ResponsiveContainer>
        
        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
           <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Total Cycle</span>
           <span className="text-3xl font-black tracking-tighter">24<span className="text-cyan-500 text-sm">h</span></span>
        </div>
      </div>

      {/* Legend Grid */}
      <div className="mt-8 grid grid-cols-3 gap-4 border-t border-foreground/5 pt-6">
        {data.reverse().map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.name} className="flex flex-col gap-1 group cursor-default">
              <div className="flex items-center gap-2">
                <div 
                  className="w-1.5 h-3 rounded-full transition-all group-hover:scale-y-125" 
                  style={{ backgroundColor: item.fill }} 
                />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-slate-300 transition-colors">
                  {item.name}
                </span>
              </div>
              <div className="flex items-baseline gap-1 pl-3.5">
                <span className="text-lg font-black tracking-tighter group-hover:text-cyan-400 transition-colors">
                  {item.value}
                </span>
                <span className="text-[10px] font-bold text-slate-600">h</span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
