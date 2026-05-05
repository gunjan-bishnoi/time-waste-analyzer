"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Activity, X } from "lucide-react";

export default function MethodologyModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
           <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
           />
           <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-2xl bg-card border border-border shadow-2xl rounded-2xl relative z-10 overflow-hidden"
           >
              <div className="p-10 space-y-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <Activity size={24} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-serif font-bold">Mathematical Audit</h2>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground opacity-60">Methodology & Logic</p>
                    </div>
                  </div>
                  <button 
                    onClick={onClose}
                    className="p-2 rounded-md hover:bg-muted transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-primary">01 / The 24h Cycle</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Our engine operates on a zero-sum 24-hour balance. Every second spent in one category is mathematically deducted from your total potential agency.
                      </p>
                    </div>
                    <div className="space-y-3">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-primary">02 / Yearly Projection</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        We calculate your yearly 'leakage' by extrapolating daily waste across 365.25 days, revealing the true cost of habitual friction.
                      </p>
                    </div>
                    <div className="space-y-3">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-primary">03 / Efficiency Scoring</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Your efficiency score is a weighted ratio of deep focus hours vs. passive consumption. A score above 80% represents peak human performance.
                      </p>
                    </div>
                    <div className="space-y-3">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-primary">04 / Reclaim Logic</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Suggestions are generated using a conservative 50% recovery model—assuming you can reclaim half of your wasted time through intentional friction reduction.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-border flex justify-end">
                  <button 
                    onClick={onClose}
                    className="btn-human btn-human-primary"
                  >
                    Understood
                  </button>
                </div>
              </div>
           </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
