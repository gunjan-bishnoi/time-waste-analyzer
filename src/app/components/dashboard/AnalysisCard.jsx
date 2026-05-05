"use client";

import { memo, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, 
  RefreshCcw, 
  Save,
  TrendingDown,
  Info,
  ChevronRight,
  CheckCircle2
} from "lucide-react";
import SimulationImpact from "./SimulationImpact";

const AnalysisCard = ({ analysis, realityCheck, simulationMetrics, setAsBaseline, resetSimulation, setTimeData, profile }) => {
  const [isSavingBaseline, setIsSavingBaseline] = useState(false);
  const [showSavedSuccess, setShowSavedSuccess] = useState(false);

  const handleSaveBaseline = useCallback(() => {
    setIsSavingBaseline(true);
    setAsBaseline();
    setTimeout(() => {
      setIsSavingBaseline(false);
      setShowSavedSuccess(true);
      setTimeout(() => setShowSavedSuccess(false), 2000);
    }, 800);
  }, [setAsBaseline]);

  const isSimulating = simulationMetrics?.isSimulating;
  const yearlyDays = Math.abs((simulationMetrics?.savedPerYear || 0) / 24).toFixed(1);
  const hoursDiff = simulationMetrics?.savedPerDay || 0;

  return (
    <div className="p-8 lg:p-12 space-y-12">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-wider">Diagnostic Intelligence</span>
          <p className="text-[10px] font-semibold text-muted-foreground opacity-30">AUDIT_REF: 2.04.88</p>
        </div>
        {isSimulating && (
          <div className="flex items-center gap-2 bg-primary/5 px-3 py-1 rounded-md border border-primary/10">
             <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
             <span className="text-[10px] font-bold uppercase text-primary tracking-wider">Simulation Active</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
        <div className="space-y-3">
          <p className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-wider">Efficiency Rating</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-5xl md:text-6xl font-serif font-bold tracking-tight">
              {isSimulating ? (analysis.efficiency + (simulationMetrics.savedPerDay * 4)).toFixed(0) : analysis.efficiency}%
            </h3>
          </div>
          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary" 
              initial={{ width: 0 }}
              animate={{ width: `${analysis.efficiency}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-wider">Agency Leakage</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-5xl md:text-6xl font-serif font-bold tracking-tight text-danger">
              {analysis.yearlyWasteInDays}
            </h3>
            <span className="text-xs font-semibold text-muted-foreground">days/yr</span>
          </div>
          <p className="text-xs text-muted-foreground font-medium italic opacity-60">Cumulative life-hours lost per cycle</p>
        </div>
      </div>

      <div className="pt-10 border-t border-border space-y-8">
        <div className="flex items-center gap-3">
           <div className={`p-2 rounded-md ${realityCheck.severity === 'critical' ? 'bg-danger/10 text-danger' : 'bg-primary/10 text-primary'}`}>
             {realityCheck.severity === 'critical' ? <TrendingDown size={18} /> : <Info size={18} />}
           </div>
           <h4 className="text-lg font-serif font-bold tracking-tight">System Verdict</h4>
        </div>
        
        <div className="p-8 rounded-xl bg-muted/20 border border-border relative overflow-hidden group">
           <p className="text-foreground/80 leading-relaxed text-lg font-medium italic relative z-10">
             "{realityCheck.message}"
           </p>
           
           <div className="mt-8 flex justify-end relative z-10">
              <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">Diagnostic Engine</p>
                <p className="text-xl font-serif italic text-primary opacity-60">Chrono.</p>
              </div>
           </div>
        </div>

        {isSimulating && (
           <motion.div 
             initial={{ opacity: 0, scale: 0.98 }}
             animate={{ opacity: 1, scale: 1 }}
             className="p-6 rounded-xl bg-primary/5 border border-primary/10 flex flex-col sm:flex-row justify-between items-center gap-6"
           >
              <div className="space-y-1">
                 <p className="text-[11px] font-bold uppercase tracking-wider text-primary">Potential Reclaimed</p>
                 <p className="text-sm font-semibold tracking-tight">
                    {hoursDiff > 0 
                      ? `Projection yields ${yearlyDays} additional days per cycle.`
                      : `Warning: This path increases loss by ${yearlyDays} days.`}
                 </p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={resetSimulation}
                  className="p-3 rounded-md border border-border hover:bg-muted transition-all text-muted-foreground hover:text-foreground"
                  title="Discard Simulation"
                >
                  <RefreshCcw size={16} />
                </button>
                <button 
                  onClick={handleSaveBaseline}
                  disabled={isSavingBaseline}
                  className="btn-human btn-human-primary text-[11px] py-2 px-6"
                >
                  {isSavingBaseline ? "Syncing..." : "Apply Projection"}
                </button>
              </div>
           </motion.div>
        )}

        {isSimulating && hoursDiff > 0 && (
          <div className="pt-6">
            <SimulationImpact 
              savedHoursPerDay={hoursDiff} 
              hourlyRate={profile?.hourlyRate} 
            />
          </div>
        )}
      </div>

      <div className="pt-8 flex flex-col sm:flex-row gap-6">
        <button 
          onClick={handleSaveBaseline}
          disabled={!isSimulating || isSavingBaseline}
          className={`flex-1 btn-human text-[12px] font-semibold gap-2 border-border shadow-sm transition-all ${
            !isSimulating 
              ? "bg-muted/50 text-muted-foreground cursor-not-allowed opacity-70" 
              : showSavedSuccess 
                ? "bg-success text-success-foreground border-success"
                : "btn-human-outline hover:bg-muted"
          }`}
        >
          {showSavedSuccess ? <CheckCircle2 size={14} /> : <Save size={14} />}
          {showSavedSuccess ? "Baseline Locked" : isSimulating ? "Establish New Baseline" : "Current Baseline Set"}
        </button>

        {isSimulating && hoursDiff !== 0 && (
          <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-muted/20 border border-border">
             {hoursDiff > 0 ? (
               <TrendingUp size={16} className="text-success" />
             ) : (
               <TrendingDown size={16} className="text-danger" />
             )}
             <span className={`text-[11px] font-bold uppercase tracking-widest ${hoursDiff > 0 ? 'text-success' : 'text-danger'}`}>
               {hoursDiff > 0 ? `+${hoursDiff.toFixed(1)}h Agency` : `${hoursDiff.toFixed(1)}h Friction`}
             </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(AnalysisCard);
