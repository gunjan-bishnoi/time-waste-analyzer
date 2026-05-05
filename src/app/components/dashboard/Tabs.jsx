"use client";

import { useState, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Target, 
  User, 
  Settings, 
  PieChart, 
  Plus, 
  CheckCircle2, 
  Circle, 
  Trash2, 
  Save, 
  Moon, 
  Sun, 
  Bell, 
  RefreshCcw,
  Zap,
  TrendingUp,
  Clock,
  ArrowRight
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from "recharts";

// --- ANALYTICS TAB ---
export const AnalyticsTab = memo(({ analysis, timeData }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [hasExported, setHasExported] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setHasExported(true);
      setTimeout(() => setHasExported(false), 3000);
    }, 2000);
  };

  const chartData = [
    { name: "Productive", hours: analysis.productive, color: "hsl(var(--primary))" },
    { name: "Neutral", hours: analysis.neutral, color: "hsl(var(--accent))" },
    { name: "Waste", hours: analysis.waste, color: "hsl(var(--danger))" },
  ];

  const totalWaste = timeData.phone + timeData.other;
  const isWasteHigh = totalWaste > 4;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="human-card p-8 bg-card border-border shadow-sm">
          <p className="section-label mb-1">Efficiency Rate</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-serif font-bold text-primary">{analysis.productivePercentage}</span>
            <span className="text-xs font-semibold text-muted-foreground">%</span>
          </div>
        </div>
        <div className="human-card p-8 bg-card border-border shadow-sm">
          <p className="section-label mb-1">Wasted Time</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-serif font-bold text-danger">{analysis.waste.toFixed(1)}</span>
            <span className="text-xs font-semibold text-muted-foreground">h/day</span>
          </div>
        </div>
        <div className="human-card p-8 bg-card border-border shadow-sm">
          <p className="section-label mb-1">Yearly Loss</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-serif font-bold text-foreground">{analysis.yearlyWasteInDays}</span>
            <span className="text-xs font-semibold text-muted-foreground text-danger">days</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-8 human-card p-10 bg-card shadow-lg border-border">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-primary/10 text-primary">
                <TrendingUp size={18} />
              </div>
              <h3 className="text-xl font-serif font-bold">Daily Distribution</h3>
            </div>
          </div>
          
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis 
                  dataKey="name" 
                  stroke="currentColor" 
                  className="text-muted-foreground opacity-60 text-[10px] font-bold uppercase tracking-wider"
                  tickLine={false} 
                  axisLine={false} 
                  dy={10}
                />
                <YAxis 
                  stroke="currentColor" 
                  className="text-muted-foreground opacity-60 text-[10px] font-medium"
                  tickLine={false} 
                  axisLine={false} 
                />
                <Tooltip 
                  cursor={{ fill: 'hsla(var(--foreground), 0.02)' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-card border border-border rounded-lg p-4 shadow-xl">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">{payload[0].payload.name}</p>
                          <p className="text-xl font-serif font-bold">{payload[0].value} hours</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="hours" radius={[4, 4, 4, 4]} barSize={48}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="human-card p-8 flex-1 bg-card shadow-lg border-border">
            <div className="flex items-center gap-3 mb-8">
               <div className="p-2 rounded bg-accent/10 text-accent">
                <Zap size={18} />
              </div>
              <h3 className="text-lg font-serif font-bold text-foreground">Audit Insights</h3>
            </div>
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-muted/30 border border-border">
                <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest mb-2">Focus Drift</p>
                <p className="text-sm font-medium leading-relaxed">
                  {isWasteHigh 
                    ? "Significant friction identified in your afternoon blocks."
                    : "High intentionality detected in your current cycle."}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-muted/30 border border-border">
                <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest mb-2">Recovery Base</p>
                <p className="text-sm font-medium leading-relaxed">
                  {timeData.sleep < 7 
                    ? "Sleep deficit will impact your decision-making capacity by up to 15% today."
                    : "Optimal recovery baseline. Decision fatigue resistance is high."}
                </p>
              </div>
            </div>
          </div>
          
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className={`w-full flex items-center justify-between p-6 rounded-2xl font-semibold text-sm group transition-all ${
              hasExported 
                ? "bg-success text-success-foreground" 
                : "bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-70"
            }`}
          >
             <span>
               {isExporting ? "Generating Report..." : hasExported ? "Report Generated" : "Export Audit Report"}
             </span>
             {isExporting ? (
               <RefreshCcw size={16} className="animate-spin" />
             ) : hasExported ? (
               <CheckCircle2 size={16} />
             ) : (
               <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
             )}
          </button>
        </div>
      </div>

      {/* Strategic Projections */}
      <div className="space-y-8">
         <div className="flex items-center gap-4">
            <span className="text-xl font-serif font-bold">Strategic Projections</span>
            <div className="h-px flex-1 bg-border/50" />
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 human-card bg-card border-border shadow-sm space-y-4">
               <div className="flex items-center gap-2 text-primary">
                  <TrendingUp size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Efficiency Momentum</span>
               </div>
               <div>
                  <h4 className="text-3xl font-serif font-bold tracking-tight">
                     {analysis.adjustedEfficiency?.toFixed(1) || analysis.productivePercentage}%
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">Live performance adjusted for active session engagement.</p>
               </div>
            </div>

            <div className="p-8 human-card bg-card border-border shadow-sm space-y-4">
               <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Weekly Capacity</span>
               </div>
               <div>
                  <h4 className="text-3xl font-serif font-bold tracking-tight">
                     {(analysis.productive * 7).toFixed(1)}h
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">Projected high-value allocation for the next 7 cycles.</p>
               </div>
            </div>

            <div className="p-8 human-card bg-primary text-primary-foreground border-primary shadow-lg space-y-4">
               <div className="flex items-center gap-2 opacity-80">
                  <Zap size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">System Forecast</span>
               </div>
               <div>
                  <h4 className="text-2xl font-serif font-bold leading-tight">
                     Trajectory: {analysis.efficiency > 70 ? "Optimal" : analysis.efficiency > 40 ? "Stable" : "Critical"}
                  </h4>
                  <p className="text-xs opacity-70 mt-2">Maintain current momentum to reclaim {analysis.yearlyWasteInDays} days annually.</p>
               </div>
            </div>
         </div>
      </div>
    </motion.div>
  );
});

// --- GOALS TAB ---
export const GoalsTab = memo(({ goals, addGoal, toggleGoal, removeGoal }) => {
  const [newGoal, setNewGoal] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newGoal.trim()) {
      addGoal(newGoal);
      setNewGoal("");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-12"
    >
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-serif font-bold tracking-tight text-foreground">Objectives</h2>
        <p className="text-muted-foreground font-medium">Define your targets for this 24-hour cycle.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input 
          type="text" 
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          placeholder="I will focus on..." 
          className="flex-1 bg-card border border-border rounded-lg px-6 py-3 text-sm focus:outline-none focus:border-primary transition-all shadow-sm"
        />
        <button 
          type="submit"
          className="btn-human btn-human-primary py-3 px-8"
        >
          <Plus size={18} />
          <span>Add Objective</span>
        </button>
      </form>

      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {goals.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-muted-foreground/40 font-serif italic text-lg">No active objectives for this cycle.</p>
            </div>
          ) : (
            goals.map((goal) => (
              <motion.div 
                key={goal.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className={`group flex items-center justify-between p-5 human-card transition-all ${
                  goal.completed 
                    ? "bg-muted/50 border-border opacity-60" 
                    : "bg-card border-border shadow-sm"
                }`}
              >
                <div className="flex items-center gap-5">
                  <button 
                    onClick={() => toggleGoal(goal.id)}
                    className={`transition-all transform active:scale-90 ${goal.completed ? "text-primary" : "text-muted-foreground/30 hover:text-primary hover:opacity-100"}`}
                  >
                    {goal.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                  </button>
                  <span className={`text-base font-medium tracking-tight transition-all ${goal.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                    {goal.text}
                  </span>
                  {goal.completed && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-[10px] font-bold text-success uppercase tracking-widest ml-2"
                    >
                      Secured
                    </motion.span>
                  )}
                </div>
                <button 
                  onClick={() => removeGoal(goal.id)}
                  className="p-2 rounded-md hover:bg-danger/10 text-muted-foreground/20 hover:text-danger opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
});

// --- PROFILE TAB ---
export const ProfileTab = memo(({ profile, setProfile }) => {
  const [formData, setFormData] = useState(profile);
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState("");

  const validate = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.email.trim() || !formData.email.includes("@")) return "A valid email is required";
    return null;
  };

  const handleSave = () => {
    const err = validate();
    if (err) {
      setError(err);
      setTimeout(() => setError(""), 3000);
      return;
    }
    
    setProfile(formData);
    setIsSaved(true);
    setError("");
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 human-card p-10 space-y-10 bg-card border-border shadow-xl">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded bg-primary/10 text-primary">
              <User size={22} />
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold tracking-tight">Identity Profile</h3>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground opacity-60">General Settings</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Full Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-primary transition-all"
                placeholder="Name"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Email Link</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-primary transition-all"
                placeholder="Email"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Daily Target (h)</label>
              <input 
                type="number" 
                value={formData.dailyGoalHours}
                onChange={(e) => setFormData({ ...formData, dailyGoalHours: parseFloat(e.target.value) || 0 })}
                className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Primary Flow</label>
              <select 
                value={formData.preferredStudyTime}
                onChange={(e) => setFormData({ ...formData, preferredStudyTime: e.target.value })}
                className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-primary transition-all cursor-pointer"
              >
                <option value="Morning">Morning Rise</option>
                <option value="Afternoon">Afternoon Flow</option>
                <option value="Night">Night Sentinel</option>
                <option value="Flexible">Unstructured</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button 
              onClick={handleSave}
              className={`w-full btn-human ${isSaved ? "bg-success text-success-foreground" : "btn-human-primary"}`}
            >
              {isSaved ? <CheckCircle2 size={18} /> : <Save size={18} />}
              <span>{isSaved ? "Profile Saved" : "Update Profile"}</span>
            </button>
            <AnimatePresence>
              {error && (
                <motion.p 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-xs font-semibold text-danger text-center"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="human-card overflow-hidden shadow-xl bg-card border-border">
            <div className="h-40 bg-gradient-to-br from-primary/10 via-background to-accent/10 relative" />
            <div className="p-10 -mt-16 relative z-10 flex flex-col items-center">
               <div className="w-24 h-24 rounded-2xl bg-card border border-border shadow-xl flex items-center justify-center text-4xl font-serif font-bold text-primary mb-6">
                  {profile.name.charAt(0).toUpperCase()}
               </div>
               <h2 className="text-3xl font-serif font-bold text-foreground tracking-tight">{profile.name}</h2>
               <p className="text-xs font-medium text-muted-foreground/60 uppercase tracking-widest mt-1">{profile.email}</p>
               
               <div className="w-full h-px bg-border my-8" />

               <div className="w-full grid grid-cols-2 gap-8">
                <div className="text-center">
                  <p className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-wider mb-1">Target</p>
                  <p className="text-xl font-serif font-bold text-primary">{profile.dailyGoalHours}h</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-wider mb-1">Flow</p>
                  <p className="text-lg font-serif font-bold text-accent">{profile.preferredStudyTime}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

// --- SETTINGS TAB ---
export const SettingsTab = memo(({ settings, setSettings, handleReset }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-8"
    >
      <div className="human-card p-10 space-y-10 bg-card shadow-xl border-border">
        <div className="flex items-center gap-4">
           <div className="p-3 rounded bg-muted/50 text-muted-foreground">
            <Settings size={22} />
          </div>
          <div>
            <h3 className="text-2xl font-serif font-bold tracking-tight">System Configuration</h3>
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground opacity-60">Global Parameters</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-6 rounded-xl bg-muted/20 border border-border group hover:bg-muted/30 transition-all">
            <div className="flex items-center gap-5">
              {settings.darkMode ? <Moon size={20} className="text-primary" /> : <Sun size={20} className="text-accent" />}
              <div>
                <p className="text-base font-semibold tracking-tight">Appearance Mode</p>
                <p className="text-xs text-muted-foreground">Toggle between system luminosity modes</p>
              </div>
            </div>
            <button 
              onClick={() => setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }))}
              className={`w-14 h-7 rounded-full transition-all duration-300 relative p-1.5 cursor-pointer flex items-center ${settings.darkMode ? "bg-primary" : "bg-muted-foreground/20"}`}
            >
              <motion.div 
                animate={{ x: settings.darkMode ? 28 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
                className="w-4 h-4 rounded-full bg-white shadow-lg"
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-6 rounded-xl bg-muted/20 border border-border group hover:bg-muted/30 transition-all">
            <div className="flex items-center gap-5">
              <Bell size={20} className="text-muted-foreground/60 group-hover:text-foreground transition-colors" />
              <div>
                <p className="text-base font-semibold tracking-tight">Live Notifications</p>
                <p className="text-xs text-muted-foreground">System alerts for peak inefficiency</p>
              </div>
            </div>
            <button 
              onClick={() => setSettings({ ...settings, notifications: !settings.notifications })}
              className={`w-14 h-7 rounded-full transition-all duration-300 relative p-1.5 cursor-pointer flex items-center ${settings.notifications ? "bg-primary" : "bg-muted-foreground/20"}`}
            >
              <motion.div 
                animate={{ x: settings.notifications ? 28 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
                className="w-4 h-4 rounded-full bg-white shadow-lg"
              />
            </button>
          </div>
        </div>
      </div>

      <div className="human-card p-10 bg-danger/[0.02] border-danger/10 shadow-lg">
        <div className="flex items-center gap-4 mb-3">
           <div className="p-3 rounded bg-danger/10 text-danger">
            <RefreshCcw size={22} />
          </div>
          <h3 className="text-2xl font-serif font-bold text-danger">System Reset</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-10 font-medium">Resetting the engine will purge all locally cached identity and audit data. This action is irreversible.</p>
        
        <button 
          onClick={handleReset}
          className="w-full py-4 rounded-lg bg-danger/10 text-danger font-bold text-sm border border-danger/10 hover:bg-danger hover:text-white transition-all"
        >
          Purge All Data
        </button>
      </div>
    </motion.div>
  );
});

AnalyticsTab.displayName = "AnalyticsTab";
GoalsTab.displayName = "GoalsTab";
ProfileTab.displayName = "ProfileTab";
SettingsTab.displayName = "SettingsTab";
