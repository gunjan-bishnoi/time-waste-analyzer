import { useState, useEffect, useMemo, useCallback } from "react";
import { 
  calculateAnalysis, 
  generateInsights, 
  generateRealityCheck, 
  getRecommendations 
} from "@/utils/analysisEngine";

const DEFAULT_DATA = {
  sleep: 8,
  work: 8,
  phone: 2,
  travel: 1,
  exercise: 1,
  other: 4,
};

export function useTimeTracking(liveMs = 0) {
  const [timeData, setTimeData] = useState(DEFAULT_DATA);
  const [baselineData, setBaselineData] = useState(DEFAULT_DATA);
  const [goals, setGoals] = useState([]);
  const [profile, setProfile] = useState({ 
    name: "User", 
    email: "user@chrono.perf", 
    dailyGoalHours: 8, 
    preferredStudyTime: "Morning",
    hourlyRate: 50 
  });
  const [settings, setSettings] = useState({ 
    darkMode: typeof window !== "undefined" ? window.matchMedia("(prefers-color-scheme: dark)").matches : true, 
    notifications: true 
  });
  const [isMounted, setIsMounted] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  // Load persistence
  useEffect(() => {
    setIsMounted(true);
    
    const load = (key, setter) => {
      const saved = localStorage.getItem(key);
      if (saved) {
        try {
          setter(JSON.parse(saved));
        } catch (e) {
          console.error(`❌ Failed to load ${key}`);
        }
      }
    };

    load("timeWasteData", setTimeData);
    load("timeWasteBaseline", setBaselineData);
    load("timeWasteGoals", setGoals);
    load("timeWasteProfile", setProfile);
    load("timeWasteSettings", setSettings);

    const savedTime = localStorage.getItem("timeWasteLastSaved");
    if (savedTime) setLastSaved(new Date(parseInt(savedTime)));
  }, []);

  // Save persistence
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("timeWasteData", JSON.stringify(timeData));
      localStorage.setItem("timeWasteBaseline", JSON.stringify(baselineData));
      localStorage.setItem("timeWasteGoals", JSON.stringify(goals));
      localStorage.setItem("timeWasteProfile", JSON.stringify(profile));
      localStorage.setItem("timeWasteSettings", JSON.stringify(settings));
      
      const now = Date.now();
      localStorage.setItem("timeWasteLastSaved", now.toString());
      setLastSaved(new Date(now));
    }
  }, [timeData, baselineData, goals, profile, settings, isMounted]);

  const handleReset = useCallback(() => {
    if (window.confirm("Are you sure you want to reset all data? This cannot be undone.")) {
      console.log("🔄 Resetting all data to factory defaults");
      setTimeData(DEFAULT_DATA);
      setBaselineData(DEFAULT_DATA);
      setGoals([]);
      setProfile({ 
        name: "User", 
        email: "user@chrono.perf", 
        dailyGoalHours: 8, 
        preferredStudyTime: "Morning" 
      });
      localStorage.clear();
      window.location.reload(); // Hard reset
    }
  }, []);

  const addGoal = (text) => {
    setGoals(prev => [...prev, { id: Date.now(), text, completed: false }]);
  };

  const toggleGoal = (id) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const removeGoal = (id) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const setAsBaseline = useCallback(() => {
    setBaselineData(timeData);
    setLastSaved(new Date());
    localStorage.setItem("timeWasteBaseline", JSON.stringify(timeData));
    localStorage.setItem("timeWasteLastSaved", Date.now().toString());
  }, [timeData]);

  const resetSimulation = useCallback(() => {
    setTimeData(baselineData);
  }, [baselineData]);

  const analysis = useMemo(() => {
    const base = calculateAnalysis(timeData);
    const liveActiveHours = liveMs / (1000 * 60 * 60);
    return {
      ...base,
      liveActiveHours,
      adjustedEfficiency: Math.min(100, base.efficiency + (liveActiveHours * 2))
    };
  }, [timeData, liveMs]);
  const insights = useMemo(() => generateInsights(timeData, analysis), [timeData, analysis]);
  const realityCheck = useMemo(() => generateRealityCheck(analysis, timeData), [analysis, timeData]);
  const recommendations = useMemo(() => getRecommendations(timeData, analysis), [timeData, analysis]);
  
  const simulationMetrics = useMemo(() => {
    const currentWaste = timeData.phone + timeData.other;
    const baselineWaste = baselineData.phone + baselineData.other;
    const savedPerDay = baselineWaste - currentWaste;
    const isSimulating = JSON.stringify(timeData) !== JSON.stringify(baselineData);

    return {
      savedPerDay,
      savedPerYear: savedPerDay * 365,
      isSimulating
    };
  }, [timeData, baselineData]);

  return {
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
  };
}
