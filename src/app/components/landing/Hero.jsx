"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Fingerprint, Activity, Clock, ChevronRight } from "lucide-react";
import MethodologyModal from "@/app/components/ui/MethodologyModal";

export default function Hero({ onStartAudit }) {
  const [showMethodology, setShowMethodology] = useState(false);
  const [hoveredBadge, setHoveredBadge] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 pb-32 overflow-hidden px-6 lg:px-12 bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-[1200px] w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          <div className="lg:col-span-7 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold uppercase tracking-wider">
                <span>System Update v2.4</span>
                <ChevronRight size={12} />
              </div>
              <h1 className="hero-headline">
                Your 24 hours <br /> 
                <span className="text-primary italic opacity-90">are being stolen</span> <br />
                by defaults.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed max-w-xl"
            >
              The most expensive resource you own is being spent on autopilot. 
              Break the loop with a mathematical audit of your existence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 items-center"
            >
               <button 
                onClick={onStartAudit}
                className="btn-human btn-human-primary px-10 py-4 text-base"
              >
                Start the Audit
                <ArrowRight size={18} />
              </button>
              
              <button 
                onClick={() => setShowMethodology(true)}
                className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 px-6"
              >
                Explore Methodology
                <ArrowRight size={14} className="opacity-40" />
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.6 }}
              className="pt-10 flex items-center gap-10 text-[10px] font-bold text-muted-foreground uppercase tracking-widest"
            >
               <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-success" />
                 Verified Engine
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                 Real-time Sync
               </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="human-card p-12 space-y-10 bg-card shadow-2xl border-border relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
                <Fingerprint size={120} />
              </div>
              
              <div className="flex items-center gap-4 text-primary">
                <Clock size={20} />
                <span className="text-[11px] font-bold uppercase tracking-widest">Temporal Constant</span>
              </div>
              
              <div className="space-y-2">
                 <h2 className="text-6xl font-serif font-bold tracking-tight">8,760<span className="text-2xl text-muted-foreground ml-1">h</span></h2>
                 <p className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-widest">Available per annum</p>
              </div>
              
              <div className="h-px w-full bg-border" />
              
              <p className="text-base italic font-medium leading-relaxed text-muted-foreground">
                "The average human spends 2,737 hours sleeping and 2,000 hours working. 
                What happens to the remaining 4,023?"
              </p>
              
              <div className="pt-4 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">
                 <span>Ref: STAT-2024</span>
                 <span>Diag: v2.4</span>
              </div>
            </motion.div>
            
            {/* Floating Detail */}
            <div className="absolute -bottom-6 -left-6 z-20">
              <motion.button 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                onClick={onStartAudit}
                onMouseEnter={() => setHoveredBadge(true)}
                onMouseLeave={() => setHoveredBadge(false)}
                className="p-6 human-card bg-primary text-primary-foreground shadow-xl flex items-center gap-3 group hover:scale-105 hover:brightness-110 active:scale-95 transition-all cursor-pointer relative"
              >
                 <div className="relative">
                   <Activity size={18} className="relative z-10" />
                   <motion.div 
                     animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className="absolute inset-0 bg-primary-foreground/30 rounded-full"
                   />
                 </div>
                 <span className="text-xs font-bold uppercase tracking-wider">Live Audit Active</span>

                 <AnimatePresence>
                   {hoveredBadge && (
                     <motion.div
                       initial={{ opacity: 0, y: 10, scale: 0.95 }}
                       animate={{ opacity: 1, y: 0, scale: 1 }}
                       exit={{ opacity: 0, y: 10, scale: 0.95 }}
                       className="absolute bottom-full left-0 mb-4 w-48 bg-card border border-border shadow-2xl rounded-xl p-4 text-foreground pointer-events-none"
                     >
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3 pb-2 border-b border-border">Diagnostics</p>
                        <div className="space-y-2">
                           <div className="flex justify-between items-center">
                              <span className="text-[10px] font-medium opacity-50">Entropy</span>
                              <span className="text-[10px] font-bold text-primary">0.24 Δ</span>
                           </div>
                           <div className="flex justify-between items-center">
                              <span className="text-[10px] font-medium opacity-50">Sync</span>
                              <span className="text-[10px] font-bold text-success">99.9%</span>
                           </div>
                           <div className="flex justify-between items-center">
                              <span className="text-[10px] font-medium opacity-50">Load</span>
                              <span className="text-[10px] font-bold text-accent">Optimal</span>
                           </div>
                        </div>
                     </motion.div>
                   )}
                 </AnimatePresence>
              </motion.button>
            </div>
          </div>

        </div>
      </div>

      <MethodologyModal isOpen={showMethodology} onClose={() => setShowMethodology(false)} />
    </section>
  );
}
