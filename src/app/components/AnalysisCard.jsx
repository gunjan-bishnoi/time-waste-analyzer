"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, 
  Trash2, 
  MinusCircle, 
  Calendar,
  Zap,
  Info,
  ArrowRight,
  Sparkles,
  Save,
  Clock
} from "lucide-react";

export default function AnalysisCard({ analysis, insights, realityCheck, total, simulationMetrics, setAsBaseline }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="glass-card p-6 sm:p-8 space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Card Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <TrendingUp size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Performance Analysis</h2>
            <p className="text-sm text-slate-400">Real-time efficiency breakdown</p>
          </div>
        </div>
        
        {simulationMetrics?.isSimulating && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={setAsBaseline}
            className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-all group"
            title="Save as Baseline"
          >
            <Save size={18} className="group-hover:rotate-12 transition-transform" />
          </motion.button>
        )}
      </div>

      {/* What If Simulation Section */}
      <AnimatePresence>
        {simulationMetrics?.isSimulating && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className={`p-5 rounded-2xl border relative overflow-hidden group ${
              simulationMetrics.savedPerDay >= 0 
                ? "bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border-emerald-500/20" 
                : "bg-gradient-to-br from-rose-500/10 to-orange-500/10 border-rose-500/20"
            }`}>
              <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                {simulationMetrics.savedPerDay >= 0 ? <Sparkles size={48} className="text-emerald-400" /> : <AlertCircle size={48} className="text-rose-400" />}
              </div>
              
              <div className="flex items-center gap-2 mb-4">
                <div className={`p-1.5 rounded-md ${
                  simulationMetrics.savedPerDay >= 0 ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
                }`}>
                  {simulationMetrics.savedPerDay >= 0 ? <Sparkles size={14} /> : <Zap size={14} />}
                </div>
                <h3 className={`text-xs font-black uppercase tracking-[0.2em] ${
                  simulationMetrics.savedPerDay >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}>
                  {simulationMetrics.savedPerDay >= 0 ? "Potential Improvement" : "Efficiency Leak"}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Time {simulationMetrics.savedPerDay >= 0 ? "Saved" : "Lost"} / Day</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-white tracking-tighter">
                      {simulationMetrics.savedPerDay >= 0 ? "+" : ""}{simulationMetrics.savedPerDay.toFixed(1)}
                    </span>
                    <span className={`text-xs font-bold ${simulationMetrics.savedPerDay >= 0 ? "text-emerald-400" : "text-rose-400"}`}>h</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Time {simulationMetrics.savedPerDay >= 0 ? "Saved" : "Lost"} / Year</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-white tracking-tighter">
                      {simulationMetrics.savedPerDay >= 0 ? "+" : ""}{simulationMetrics.savedPerDay * 365 >= 0 ? (simulationMetrics.savedPerDay * 365).toFixed(0) : (simulationMetrics.savedPerDay * 365).toFixed(0)}
                    </span>
                    <span className={`text-xs font-bold ${simulationMetrics.savedPerDay >= 0 ? "text-emerald-400" : "text-rose-400"}`}>h</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-foreground/10">
                <p className={`text-[11px] font-medium leading-snug ${
                  simulationMetrics.savedPerDay >= 0 ? "text-emerald-400/80" : "text-rose-400/80"
                }`}>
                  {simulationMetrics.savedPerDay >= 0 
                    ? <>By sticking to these adjustments, you reclaim <b>{((simulationMetrics.savedPerYear) / 24).toFixed(0)} full days</b> of your life every year.</>
                    : <>Warning: These changes will cost you <b>{Math.abs(simulationMetrics.savedPerYear / 24).toFixed(0)} full days</b> of your life every year.</>
                  }
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bento Grid Metrics */}
      <div className="grid grid-cols-2 gap-4">
        {/* Productive */}
        <motion.div
          variants={itemVariants}
          className="bento-item border-emerald-500/10 bg-emerald-500/5 group"
        >
          <div className="flex items-center gap-2 mb-3">
            <Zap size={14} className="text-emerald-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Productive</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-emerald-400 tracking-tighter">
              {analysis.productive.toFixed(1)}
            </span>
            <span className="text-xs text-slate-500 font-medium">h</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">
            {analysis.productivePercentage}% efficiency
          </p>
        </motion.div>

        {/* Wasted */}
        <motion.div
          variants={itemVariants}
          className="bento-item border-rose-500/10 bg-rose-500/5 group"
        >
          <div className="flex items-center gap-2 mb-3">
            <Trash2 size={14} className="text-rose-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Wasted</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-rose-400 tracking-tighter">
              {analysis.waste.toFixed(1)}
            </span>
            <span className="text-xs text-slate-500 font-medium">h</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">
            {analysis.wastedPercentage}% potential loss
          </p>
        </motion.div>

        {/* Neutral */}
        <motion.div
          variants={itemVariants}
          className="bento-item border-amber-500/10 bg-amber-500/5 group"
        >
          <div className="flex items-center gap-2 mb-3">
            <MinusCircle size={14} className="text-amber-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Neutral</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-amber-400 tracking-tighter">
              {analysis.neutral.toFixed(1)}
            </span>
            <span className="text-xs text-slate-500 font-medium">h</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">
            {analysis.neutralPercentage}% maintenance
          </p>
        </motion.div>

        {/* Yearly Impact */}
        <motion.div
          variants={itemVariants}
          className="bento-item border-rose-500/10 bg-rose-500/5 group"
        >
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={14} className="text-rose-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Yearly Loss</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-rose-400 tracking-tighter">
              {analysis.yearlyWasteInDays}
            </span>
            <span className="text-xs text-slate-500 font-medium">d</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">
            Projected time leak
          </p>
        </motion.div>
      </div>

      {/* Reality Check Alert */}
      <motion.div
        variants={itemVariants}
        className={`relative overflow-hidden rounded-2xl p-5 border-l-4 ${
          realityCheck.persona.color === "rose"
            ? "border-l-rose-500 bg-rose-500/5 border-rose-500/10"
            : realityCheck.persona.color === "amber"
            ? "border-l-amber-500 bg-amber-500/5 border-amber-500/10"
            : "border-l-cyan-500 bg-cyan-500/5 border-cyan-500/10"
        }`}
      >
        <div className="flex items-start gap-4">
          <div className={`p-2 rounded-lg ${
            realityCheck.persona.color === "rose" 
              ? "bg-rose-500/10 text-rose-400" 
              : realityCheck.persona.color === "amber"
              ? "bg-amber-500/10 text-amber-400"
              : "bg-cyan-500/10 text-cyan-400"
          }`}>
            <Info size={18} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-sm font-bold text-white">{realityCheck.title}</h4>
              <span className={`text-[8px] font-black uppercase tracking-[0.2em] px-1.5 py-0.5 rounded border ${
                realityCheck.persona.tone === "brutal"
                  ? "bg-rose-500/10 border-rose-500/20 text-rose-400"
                  : realityCheck.persona.tone === "motivational"
                  ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                  : "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"
              }`}>
                {realityCheck.persona.tone}
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4 italic font-medium">"{realityCheck.message}"</p>
            <div className="flex items-center gap-2 group/btn cursor-pointer">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 group-hover/btn:text-cyan-300 transition-colors">
                Recommended Action
              </span>
              <ArrowRight size={12} className="text-cyan-400 group-hover/btn:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Insights Section */}
      {insights.length > 0 && (
        <motion.div variants={itemVariants} className="pt-2 border-t border-foreground/5">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={14} className="text-amber-400" />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Key Insights</span>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {insights.slice(0, 3).map((insight, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-foreground/5 border border-foreground/5 hover:border-foreground/10 transition-colors"
              >
                <div className="flex justify-between items-start mb-1">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{insight.title}</h5>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    insight.type === "warning" ? "bg-rose-500/10 text-rose-400" : "bg-emerald-500/10 text-emerald-400"
                  }`}>
                    {insight.type.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm font-bold text-white mb-1">{insight.value}</p>
                <p className="text-[11px] text-slate-500 leading-snug">{insight.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
