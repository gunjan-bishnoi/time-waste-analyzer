"use client";

import { motion } from "framer-motion";
import { 
  Lightbulb, 
  ChevronRight, 
  ArrowUpRight, 
  Clock, 
  Trophy,
  Activity,
  AlertTriangle,
  Zap
} from "lucide-react";

export default function SuggestionsPanel({ analysis, recommendations, realityCheck, setTimeData }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 15 },
    visible: { opacity: 1, x: 0 },
  };

  const getPriorityStyles = (priority) => {
    switch (priority) {
      case "critical":
        return {
          bg: "bg-rose-500/5 hover:bg-rose-500/10",
          border: "border-rose-500/10 hover:border-rose-500/20",
          icon: <AlertTriangle size={16} className="text-rose-400" />,
          badge: "bg-rose-500/10 text-rose-400"
        };
      case "high":
        return {
          bg: "bg-amber-500/5 hover:bg-amber-500/10",
          border: "border-amber-500/10 hover:border-amber-500/20",
          icon: <Zap size={16} className="text-amber-400" />,
          badge: "bg-amber-500/10 text-amber-400"
        };
      default:
        return {
          bg: "bg-blue-500/5 hover:bg-blue-500/10",
          border: "border-blue-500/10 hover:border-blue-500/20",
          icon: <Activity size={16} className="text-blue-400" />,
          badge: "bg-blue-500/10 text-blue-400"
        };
    }
  };

  return (
    <motion.div
      className="glass-card flex flex-col h-full p-6 sm:p-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Card Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <Lightbulb size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Optimization Plan</h2>
            <p className="text-sm text-slate-400">Personalized strategy for your day</p>
          </div>
        </div>
      </div>

      {/* Recommendations List */}
      <div className="flex-1 space-y-4 mb-8 overflow-y-auto pr-1 custom-scrollbar">
        {recommendations.length === 0 ? (
          <motion.div
            variants={itemVariants}
            className="flex-1 flex flex-col items-center justify-center text-center py-12"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4 border border-emerald-500/20">
              <Trophy size={32} className="text-emerald-400" />
            </div>
            <h3 className="font-bold mb-1">Peak Performance</h3>
            <p className="text-slate-500 text-xs">Your schedule is perfectly optimized.</p>
          </motion.div>
        ) : (
          recommendations.map((rec, index) => {
            const styles = getPriorityStyles(rec.priority);
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group cursor-pointer rounded-2xl p-4 border ${styles.bg} ${styles.border} transition-all duration-300`}
                whileHover={{ scale: 1.01 }}
                onClick={() => {
                  if (rec.title.includes("Phone")) setTimeData(prev => ({ ...prev, phone: 1.5 }));
                  if (rec.title.includes("Exercise")) setTimeData(prev => ({ ...prev, exercise: 1 }));
                  if (rec.title.includes("Sleep")) setTimeData(prev => ({ ...prev, sleep: 8 }));
                  if (rec.title.includes("Work")) setTimeData(prev => ({ ...prev, work: 8 }));
                }}
              >
                <div className="flex gap-4">
                  <div className="mt-0.5">{styles.icon}</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-sm font-bold group-hover:text-cyan-400 transition-colors">
                        {rec.title}
                      </h3>
                      <ChevronRight size={14} className="text-slate-600 group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mb-3">
                      {rec.action}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${styles.badge}`}>
                        {rec.impact.toUpperCase()} IMPACT
                      </span>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400">
                        <ArrowUpRight size={10} />
                        <span>{rec.yearlyGain} GAIN</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Footer / Summary */}
      <div className="mt-auto pt-6 border-t border-foreground/5 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Activity size={14} className="text-cyan-400" />
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Impact Projection</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-foreground/5 border border-foreground/5">
            <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Yearly Loss</p>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black text-rose-400">
                {(analysis.yearlyWaste / 24).toFixed(0)}
              </span>
              <span className="text-xs text-slate-500">days</span>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-foreground/5 border border-foreground/5">
            <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Potential Gain</p>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black text-emerald-400">
                +{((analysis.waste * 0.5 * 365) / 24).toFixed(0)}
              </span>
              <span className="text-xs text-slate-500">days</span>
            </div>
          </div>
        </div>

        <div className="relative p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/10 overflow-hidden group">
          <div className="absolute top-0 right-0 p-1">
             <Zap size={40} className="text-cyan-500/10 -rotate-12" />
          </div>
          <p className="text-xs text-cyan-400 font-bold leading-relaxed relative z-10">
            {realityCheck.severity === "critical"
              ? "Your current habits are costing you weeks per year. Small changes today yield massive gains tomorrow."
              : "You're doing better than most. Refine these last few areas to unlock your full potential."}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
