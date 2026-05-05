"use client";

import { useState, useEffect, useRef, useCallback } from "react";

/**
 * PRODUCTION-READY TEMPORAL TRACKER
 * 
 * Features:
 * - Active vs Idle time detection (5-minute default idle threshold)
 * - Tab visibility sensing (pauses when user switches tabs)
 * - Session state persistence (handles refreshes)
 * - Performance-optimized heartbeat (low CPU overhead)
 */

const IDLE_THRESHOLD = 5 * 60 * 1000; // 5 minutes in ms
const SAVE_INTERVAL = 5000; // Persist every 5 seconds

export function useActivityTracker() {
  const [session, setSession] = useState({
    isActive: true,
    startTime: null,
    totalActiveMs: 0,
    lastActivity: Date.now(),
  });

  const [isIdle, setIsIdle] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  // Refs for precise timing without re-renders
  const timerRef = useRef(null);
  const lastTickRef = useRef(Date.now());
  const totalMsRef = useRef(0);

  // Initialize session
  useEffect(() => {
    const saved = localStorage.getItem("chrono_session_active");
    const startTime = saved ? parseInt(saved) : Date.now();
    
    setSession(prev => ({ ...prev, startTime }));
    if (!saved) localStorage.setItem("chrono_session_active", startTime.toString());
    
    lastTickRef.current = Date.now();
    
    return () => stopHeartbeat();
  }, []);

  const stopHeartbeat = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startHeartbeat = useCallback(() => {
    stopHeartbeat();
    lastTickRef.current = Date.now();
    
    timerRef.current = setInterval(() => {
      const now = Date.now();
      const delta = now - lastTickRef.current;
      
      // Only accumulate time if we are not idle and tab is visible
      if (!isIdle && !isTabHidden) {
        totalMsRef.current += delta;
        setSession(prev => ({
          ...prev,
          totalActiveMs: totalMsRef.current
        }));
      }
      
      lastTickRef.current = now;
      
      // Auto-save logic
      if (Math.floor(now / 1000) % (SAVE_INTERVAL / 1000) === 0) {
        localStorage.setItem("chrono_total_active", totalMsRef.current.toString());
      }
    }, 1000);
  }, [isIdle, isTabHidden, stopHeartbeat]);

  // Handle User Activity (Reset Idle)
  useEffect(() => {
    const handleActivity = () => {
      if (isIdle) setIsIdle(false);
      setSession(prev => ({ ...prev, lastActivity: Date.now() }));
    };

    const events = ["mousedown", "mousemove", "keydown", "scroll", "touchstart"];
    events.forEach(e => window.addEventListener(e, handleActivity));

    const idleCheck = setInterval(() => {
      const timeSinceLastActivity = Date.now() - session.lastActivity;
      if (timeSinceLastActivity > IDLE_THRESHOLD && !isIdle) {
        setIsIdle(true);
      }
    }, 10000); // Check every 10s

    return () => {
      events.forEach(e => window.removeEventListener(e, handleActivity));
      clearInterval(idleCheck);
    };
  }, [isIdle, session.lastActivity]);

  // Handle Tab Visibility
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Heartbeat management
  useEffect(() => {
    startHeartbeat();
    return () => stopHeartbeat();
  }, [startHeartbeat, stopHeartbeat]);

  // Format helper
  const formatTime = (ms) => {
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const hours = Math.floor((ms / (1000 * 60 * 60)));
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return {
    isActive: !isIdle && !isTabHidden,
    isIdle,
    isTabHidden,
    startTime: session.startTime,
    totalMs: session.totalActiveMs,
    formattedTime: formatTime(session.totalActiveMs),
    sessionStartFormatted: session.startTime ? new Date(session.startTime).toLocaleTimeString() : "--:--"
  };
}
