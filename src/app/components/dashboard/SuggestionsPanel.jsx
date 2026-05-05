"use client";

import { memo, useCallback } from "react";
import { motion } from "framer-motion";
import { 
  Lightbulb, 
  ChevronRight, 
  ArrowUpRight, 
  Trophy,
  Activity,
  Zap,
  Target
} from "lucide-react";

const SuggestionsPanel = ({ analysis, recommendations, realityCheck, setTimeData }) => {
  const handleApply = useCallback((title) => {
    setTimeData(prev => {
      const next = { ...prev };
      if (title.includes("Phone")) next.phone = 1.5;
      if (title.includes("Exercise")) next.exercise = 1;
      if (title.includes("Sleep")) next.sleep = 8;
      if (title.includes("Work")) next.work = 8;
      return next;
    });
  }, [setTimeData]);

  const potentialGainDays = ((analysis.waste * 0.5 * 365) / 24).toFixed(0);

  return (
    <div className="p-8 lg:p-10 h-full flex flex-col">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-md bg-accent/10 text-accent">
            <Lightbulb size={18} />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold tracking-tight">Optimization Plan</h2>
            <p className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-wider">Strategic Refinements</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-6 mb-10 overflow-y-auto pr-1 custom-scrollbar">
        {recommendations.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <Trophy size={32} className="text-success mb-4 opacity-40" />
            <h3 className="text-lg font-serif font-bold mb-1">Optimal State</h3>
            <p className="text-muted-foreground text-xs italic">Your schedule is mathematically efficient.</p>
          </div>
        ) : (
          recommendations.map((rec, index) => (
            <div 
              key={index}
              onClick={() => handleApply(rec.title)}
              className="group cursor-pointer p-5 rounded-xl border border-transparent hover:border-border hover:bg-muted/50 transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-base font-semibold group-hover:text-primary transition-colors">{rec.title}</h3>
                <ArrowUpRight size={14} className="text-muted-foreground/40 group-hover:text-primary transition-all" />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                {rec.action}
              </p>
              <div className="flex items-center gap-4">
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${
                  rec.impact === 'high' ? 'bg-danger/10 text-danger' : 'bg-primary/10 text-primary'
                } uppercase tracking-wider`}>
                  {rec.impact} impact
                </span>
                <span className="text-[9px] font-bold text-success uppercase tracking-widest flex items-center gap-1">
                  <Activity size={10} />
                  +{rec.yearlyGain} Gain
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-auto pt-8 border-t border-border space-y-8">
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-[10px] font-bold text-muted-foreground/40 uppercase mb-1 tracking-wider">Yearly Leakage</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-serif font-bold text-danger">{analysis.yearlyWasteInDays}</span>
              <span className="text-xs font-semibold text-muted-foreground opacity-40">days</span>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold text-muted-foreground/40 uppercase mb-1 tracking-wider">Possible Gain</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-serif font-bold text-success">+{potentialGainDays}</span>
              <span className="text-xs font-semibold text-muted-foreground opacity-40">days</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-muted/20 border border-border">
          <p className="text-xs text-muted-foreground/80 font-medium leading-relaxed italic">
            {realityCheck.severity === "critical"
              ? "Small refinements are the bridge to your ideal self. Your current trajectory has significant untapped potential."
              : "Maintaining peak momentum requires minor, consistent adjustments. You are operating at a high level."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default memo(SuggestionsPanel);
