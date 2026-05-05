"use client";

import { motion } from "framer-motion";
import { Book, GraduationCap, DollarSign, Activity, ArrowUpRight } from "lucide-react";

export default function SimulationImpact({ savedHoursPerDay, hourlyRate = 50 }) {
  const yearlyHours = savedHoursPerDay * 365;
  
  const impacts = [
    {
      id: "monetary",
      label: "Economic Potential",
      value: `$${(yearlyHours * hourlyRate).toLocaleString()}`,
      description: "Annual value reclaimed at your current market rate.",
      icon: DollarSign,
      color: "text-success",
      bg: "bg-success/5"
    },
    {
      id: "knowledge",
      label: "Intellectual Depth",
      value: `${Math.floor(yearlyHours / 8)} Books`,
      description: "Based on 8 hours per standard publication.",
      icon: Book,
      color: "text-primary",
      bg: "bg-primary/5"
    },
    {
      id: "skills",
      label: "Skill Acquisition",
      value: `${(yearlyHours / 100).toFixed(1)} Mastery`,
      description: "Standard units of 100-hour intensive study blocks.",
      icon: GraduationCap,
      color: "text-accent",
      bg: "bg-accent/5"
    },
    {
      id: "vitality",
      label: "Physical Capacity",
      value: `${Math.floor(yearlyHours / 45)} Marathons`,
      description: "Equivalent training cycles for endurance benchmarks.",
      icon: Activity,
      color: "text-danger",
      bg: "bg-danger/5"
    }
  ];

  if (savedHoursPerDay <= 0) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Trajectory Projection</span>
            <div className="h-px w-8 bg-primary/20" />
         </div>
         <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest">
            Per Annum
         </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {impacts.map((impact, idx) => (
          <motion.div
            key={impact.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`p-6 rounded-2xl border border-border group hover:shadow-lg transition-all ${impact.bg}`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${impact.bg} border border-border/50`}>
                <impact.icon size={18} className={impact.color} />
              </div>
              <ArrowUpRight size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
            </div>
            
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-wider">
                {impact.label}
              </p>
              <h4 className={`text-2xl font-serif font-bold tracking-tight ${impact.color}`}>
                {impact.value}
              </h4>
              <p className="text-[11px] font-medium leading-relaxed text-muted-foreground/80 mt-2">
                {impact.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="p-5 rounded-xl bg-muted/30 border border-border mt-2">
         <p className="text-xs font-medium text-center text-muted-foreground italic">
            "Time is the only asset that cannot be back-tested. This projection represents your reclaimable future."
         </p>
      </div>
    </div>
  );
}
