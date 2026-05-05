"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { 
  Moon, 
  Briefcase, 
  Smartphone, 
  Car, 
  Dumbbell, 
  Target, 
  CheckCircle2,
  AlertCircle
} from "lucide-react";

const CATEGORIES = [
  { key: "sleep", label: "Rest", icon: Moon, color: "text-indigo-500" },
  { key: "work", label: "Focus", icon: Briefcase, color: "text-primary" },
  { key: "phone", label: "Scroll", icon: Smartphone, color: "text-danger" },
  { key: "travel", label: "Transit", icon: Car, color: "text-accent" },
  { key: "exercise", label: "Vigor", icon: Dumbbell, color: "text-success" },
  { key: "other", label: "Misc", icon: Target, color: "text-muted-foreground" },
];

const InputForm = ({ timeData, setTimeData, total }) => {
  const handleChange = (key, value) => {
    setTimeData(prev => ({
      ...prev,
      [key]: Math.max(0, Math.min(24, parseFloat(value) || 0)),
    }));
  };

  const isValid = total === 24;

  return (
    <div className="p-8 lg:p-10 space-y-10">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-wider">Allocation Ledger</span>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${isValid ? "bg-success/10 text-success" : "bg-danger/10 text-danger"}`}>
          {isValid ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
          <span>{isValid ? "Balanced" : "Unbalanced"}</span>
        </div>
      </div>

      <div className="space-y-8">
        {CATEGORIES.map((category) => {
          const Icon = category.icon;
          const value = timeData[category.key];
          
          return (
            <div key={category.key} className="group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                   <div className={`p-1.5 rounded-md bg-muted/50 ${category.color}`}>
                     <Icon size={14} />
                   </div>
                   <label className="text-sm font-semibold text-foreground/80">
                     {category.label}
                   </label>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-serif font-bold">
                    {value.toFixed(1)}
                  </span>
                  <span className="text-[10px] font-semibold text-muted-foreground opacity-40 uppercase">h</span>
                </div>
              </div>

              <div className="relative pt-2">
                <input
                  type="range"
                  min="0"
                  max="18"
                  step="0.5"
                  value={value}
                  onChange={(e) => handleChange(category.key, e.target.value)}
                  className="w-full h-1.5 bg-muted rounded-full appearance-none cursor-pointer accent-primary hover:bg-muted-foreground/20 transition-all"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-8 border-t border-border">
        <div className="flex items-center justify-between mb-4">
           <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/60">Matrix Total</p>
           <div className="flex items-baseline gap-1">
             <span className={`text-3xl font-serif font-bold tracking-tight ${isValid ? "text-foreground" : "text-danger"}`}>
               {total.toFixed(1)}
             </span>
             <span className="text-xs font-semibold text-muted-foreground opacity-40">/ 24.0h</span>
           </div>
        </div>

        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            className={`h-full ${isValid ? "bg-primary" : "bg-danger"}`}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((total / 24) * 100, 100)}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />
        </div>

        {!isValid && (
          <p className="mt-4 text-[10px] font-bold text-danger uppercase tracking-widest text-center">
            {total > 24 ? `Over limit by ${(total - 24).toFixed(1)}h` : `Needs ${(24 - total).toFixed(1)}h more`}
          </p>
        )}
      </div>
    </div>
  );
};

export default memo(InputForm);
