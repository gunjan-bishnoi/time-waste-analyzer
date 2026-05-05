"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCcw, Clock, X, ChevronRight } from "lucide-react";
import { useTimeTracking } from "@/hooks/useTimeTracking";
import { useActivityTracker } from "@/hooks/useActivityTracker";

// Layout Components
import Sidebar from "@/app/components/layout/Sidebar";
import Header from "@/app/components/layout/Header";

// Dashboard Components
import InputForm from "@/app/components/dashboard/InputForm";
import TimeChart from "@/app/components/dashboard/TimeChart";
import AnalysisCard from "@/app/components/dashboard/AnalysisCard";
import SuggestionsPanel from "@/app/components/dashboard/SuggestionsPanel";

import Hero from "@/app/components/landing/Hero";
import LoadingScreen from "@/app/components/ui/LoadingScreen";
import MethodologyModal from "@/app/components/ui/MethodologyModal";

// Tab Content Components
import {
  AnalyticsTab,
  GoalsTab,
  ProfileTab,
  SettingsTab
} from "@/app/components/dashboard/Tabs";

export default function DashboardContent() {
  const tracker = useActivityTracker();
  
  const {
    timeData,
    setTimeData,
    analysis,
    insights,
    realityCheck,
    recommendations,
    simulationMetrics,
    goals,
    addGoal,
    toggleGoal,
    removeGoal,
    profile,
    setProfile,
    settings,
    setSettings,
    lastSaved,
    handleReset,
    setAsBaseline,
    resetSimulation,
    isMounted
  } = useTimeTracking(tracker.totalMs);

  const [view, setView] = useState("landing"); // landing | loading | dashboard
  const [activeTab, setActiveTab] = useState("dashboard"); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showMethodology, setShowMethodology] = useState(false);

  const startDashboard = () => {
    setView("loading");
    setTimeout(() => {
      setView("dashboard");
    }, 1200);
  };

  // Realistic Startup Sync Simulation
  useEffect(() => {
    if (view === "dashboard" && isMounted) {
      const timer = setTimeout(() => {
        // This simulates the handshake with the extension/backend
        console.log("⚡ [Chrono] Temporal Handshake Complete. Extension Linked.");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [view, isMounted]);

  useEffect(() => {
    if (isMounted) {
      if (settings.darkMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, [settings.darkMode, isMounted]);

  if (!isMounted) return <LoadingScreen />;

  return (
    <AnimatePresence mode="wait">
      {view === "landing" ? (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <Hero onStartAudit={startDashboard} />
        </motion.div>
      ) : view === "loading" ? (
        <LoadingScreen key="loading" />
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen bg-background flex overflow-hidden font-sans"
        >
          <Sidebar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            onLogoClick={() => setView("landing")}
          />

          <div className="flex-1 flex flex-col min-w-0 relative h-screen overflow-hidden">
            <Header
              onMenuClick={() => setIsMobileMenuOpen(true)}
              onReset={handleReset}
              lastSaved={lastSaved}
              profile={profile}
              setActiveTab={setActiveTab}
              settings={settings}
              setSettings={setSettings}
              onLogoClick={() => setView("landing")}
              tracker={tracker}
            />

            <main className="flex-1 overflow-y-auto custom-scrollbar px-6 lg:px-12 py-10">
              <div className="max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                  {activeTab === "dashboard" ? (
                    <motion.div
                      key="dashboard-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-20"
                    >
                      {/* Breadcrumbs / Context */}
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-muted-foreground/60 uppercase tracking-wider">
                        <span>Chrono Audit</span>
                        <ChevronRight size={12} />
                        <span className="text-foreground">Core Dashboard</span>
                      </div>

                      {/* Header Section */}
                      <header className="flex flex-col md:flex-row md:items-end justify-between gap-10">
                        <div className="space-y-3 max-w-2xl">
                          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight leading-tight">
                            Good day, {profile.name.split(' ')[0]}. <br />
                            <span className="text-primary opacity-90">Reviewing your trajectory.</span>
                          </h1>
                          <p className="text-muted-foreground text-lg font-medium max-w-lg">
                            We've processed 2,400 data points from your recent activity. Here's your current optimization status.
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="px-5 py-3 human-card bg-card shadow-sm border-border min-w-[180px]">
                            <p className="text-[11px] font-bold text-muted-foreground/40 uppercase tracking-wider mb-1">Status</p>
                            <div className="flex items-center gap-2">
                               <div className="w-2 h-2 rounded-full bg-success" />
                               <span className="text-lg font-semibold tracking-tight">System Active</span>
                            </div>
                          </div>
                        </div>
                      </header>

                      {/* Section 01: Audit Inputs */}
                      <section className="space-y-10">
                        <div className="flex items-center gap-4">
                          <span className="text-2xl font-serif font-bold">01 / Input Analysis</span>
                          <div className="h-px flex-1 bg-border/50" />
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                          <div className="lg:col-span-5">
                            <div className="human-card shadow-xl border-border">
                              <InputForm 
                                timeData={timeData} 
                                setTimeData={setTimeData} 
                                total={analysis.total} 
                              />
                            </div>
                          </div>

                          <div className="lg:col-span-7">
                            <div className="human-card bg-card shadow-lg border-border h-full flex flex-col p-10">
                               <div className="mb-8">
                                  <h3 className="text-xl font-serif font-bold mb-1">Real-time Distribution</h3>
                                  <p className="text-xs text-muted-foreground">Dynamic mapping of your 24h allocation cycle.</p>
                               </div>
                               <div className="flex-1 min-h-[300px]">
                                 <TimeChart 
                                  timeData={timeData} 
                                  analysis={analysis} 
                                />
                               </div>
                            </div>
                          </div>
                        </div>
                      </section>

                      {/* Section 02: Insights & Strategy */}
                      <section className="space-y-10">
                        <div className="flex items-center gap-4">
                          <span className="text-2xl font-serif font-bold">02 / Diagnostic Verdict</span>
                          <div className="h-px flex-1 bg-border/50" />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                          <div className="lg:col-span-7">
                            <div className="human-card shadow-2xl border-border">
                              <AnalysisCard 
                                analysis={analysis} 
                                realityCheck={realityCheck}
                                simulationMetrics={simulationMetrics}
                                setAsBaseline={setAsBaseline}
                                resetSimulation={resetSimulation}
                                setTimeData={setTimeData}
                                profile={profile}
                              />
                            </div>
                          </div>

                          <div className="lg:col-span-5 space-y-6">
                            <div className="human-card shadow-lg border-border bg-card">
                              <SuggestionsPanel 
                                analysis={analysis} 
                                recommendations={recommendations}
                                realityCheck={realityCheck}
                                setTimeData={setTimeData}
                              />
                            </div>
                            
                            <div className="p-8 rounded-2xl bg-primary/5 border border-primary/10">
                               <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">AI PROJECTION</p>
                               <p className="text-sm font-medium leading-relaxed text-foreground/80 italic">
                                 "Based on your current data, you are projected to lose 42 days of productive life this year. Adjusting your phone usage by 30% could reclaim 12 of those days."
                               </p>
                            </div>
                          </div>
                        </div>
                      </section>
                    </motion.div>
                  ) : activeTab === "analytics" ? (
                    <AnalyticsTab
                      key="analytics"
                      analysis={analysis}
                      timeData={timeData}
                    />
                  ) : activeTab === "goals" ? (
                    <GoalsTab
                      key="goals"
                      goals={goals}
                      addGoal={addGoal}
                      toggleGoal={toggleGoal}
                      removeGoal={removeGoal}
                    />
                  ) : activeTab === "profile" ? (
                    <ProfileTab
                      key="profile"
                      profile={profile}
                      setProfile={setProfile}
                    />
                  ) : (
                    <SettingsTab
                      key="settings"
                      settings={settings}
                      setSettings={setSettings}
                      handleReset={handleReset}
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Minimal Footer */}
              <footer className="mt-24 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 opacity-50">
                 <div className="text-[11px] font-semibold uppercase tracking-wider">Chrono Audit Engine v2.4</div>
                 <div className="flex items-center gap-6 text-[11px] font-semibold uppercase tracking-wider">
                    <button className="hover:text-primary transition-colors">Docs</button>
                    <button className="hover:text-primary transition-colors">API</button>
                    <button 
                      onClick={() => setShowMethodology(true)}
                      className="hover:text-primary transition-colors"
                    >
                      Methodology
                    </button>
                 </div>
              </footer>
            </main>
          </div>

          <MethodologyModal isOpen={showMethodology} onClose={() => setShowMethodology(false)} />

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] lg:hidden"
              >
                <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
                <motion.aside
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  className="absolute top-0 left-0 bottom-0 w-72 bg-card border-r border-border p-6 flex flex-col shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-8">
                    <button 
                      onClick={() => {
                        setView("landing");
                        setIsMobileMenuOpen(false);
                      }}
                      className="text-xl font-serif font-bold hover:opacity-80 transition-opacity"
                    >
                      Chrono
                    </button>
                    <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-muted-foreground">
                      <X size={20} />
                    </button>
                  </div>

                  <div className="flex-1">
                    <Sidebar
                      activeTab={activeTab}
                      setActiveTab={(tab) => {
                        setActiveTab(tab);
                        setIsMobileMenuOpen(false);
                      }}
                      onLogoClick={() => {
                        setView("landing");
                        setIsMobileMenuOpen(false);
                      }}
                    />
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
