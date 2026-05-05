"use client";

import { useState } from "react";
import { 
  Menu, 
  Search, 
  RefreshCcw, 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  Zap, 
  Trash2, 
  Clock,
  Sun,
  Moon 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useSocket } from "@/hooks/useSocket";
import { useActivityTracker } from "@/hooks/useActivityTracker";

export default function Header({ onMenuClick, onReset, lastSaved, profile, setActiveTab, settings, setSettings, onLogoClick, tracker }) {
  const [activeDropdown, setActiveDropdown] = useState(null); 
  const { notifications, isConnected, clearNotifications } = useSocket();
  const { isActive, isIdle, formattedTime, sessionStartFormatted } = tracker;

  const handleNav = (tab) => {
    setActiveTab(tab);
    setActiveDropdown(null);
  };

  const toggleDropdown = (type) => {
    setActiveDropdown(activeDropdown === type ? null : type);
  };

  return (
    <header className="h-16 border-b border-border bg-background/50 backdrop-blur-md flex items-center justify-between px-6 lg:px-10 relative z-[100]">
      <div className="flex items-center gap-8">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors"
        >
          <Menu size={20} />
        </button>

        <button 
          onClick={onLogoClick}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-5 h-5 rounded bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-[10px]">
            C
          </div>
          <span className="text-sm font-semibold tracking-tight">
            Chrono
          </span>
        </button>

        <div className="hidden md:flex items-center gap-4 max-w-sm">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/40 group-focus-within:text-primary transition-colors" size={14} />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-muted/30 border border-transparent rounded-md py-1.5 pl-9 pr-4 text-sm focus:outline-none focus:bg-background focus:border-border transition-all w-48 focus:w-64"
            />
          </div>
        </div>

        {/* Live Session Status */}
        <div className="hidden xl:flex items-center gap-4 border-l border-border pl-8 ml-4">
           <div className="flex items-center gap-3">
              <div className="relative">
                <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-success' : 'bg-warning'} transition-colors duration-500`} />
                {isActive && (
                  <motion.div 
                    animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-success rounded-full"
                  />
                )}
              </div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">
                  Session: <span className={isActive ? "text-success" : "text-warning"}>{isActive ? "Active" : isIdle ? "Idle" : "Paused"}</span>
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-serif font-bold tracking-tight">{formattedTime}</span>
                  <span className="text-[10px] text-muted-foreground/40 font-medium">since {sessionStartFormatted}</span>
                </div>
              </div>
           </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }))}
          className="p-2 rounded-md hover:bg-muted transition-all text-muted-foreground hover:text-foreground"
        >
          {settings.darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="relative">
          <button 
            onClick={() => toggleDropdown('notifications')}
            className={`p-2 transition-colors relative rounded-md ${activeDropdown === 'notifications' ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}
          >
            <Bell size={18} />
            {notifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full ring-2 ring-background" />
            )}
          </button>

          <AnimatePresence>
            {activeDropdown === 'notifications' && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                className="absolute right-0 mt-3 w-80 human-card p-5 shadow-xl z-[110]"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Activity Feed</span>
                  <button onClick={clearNotifications} className="text-[11px] font-semibold text-primary hover:underline transition-colors">
                    Clear all
                  </button>
                </div>
                
                <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
                  {notifications.length === 0 ? (
                    <div className="py-8 text-center">
                       <p className="text-xs text-muted-foreground/60">No new notifications</p>
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div key={notif.id} className="p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                        <p className="text-sm font-semibold">{notif.title}</p>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{notif.msg}</p>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative">
          <button 
            onClick={() => toggleDropdown('profile')}
            className={`w-8 h-8 rounded-md bg-primary/10 border border-primary/10 flex items-center justify-center text-xs font-bold text-primary transition-all hover:bg-primary/20 ${activeDropdown === 'profile' ? "ring-2 ring-primary/20" : ""}`}
          >
            {profile.name.charAt(0).toUpperCase()}
          </button>

          <AnimatePresence>
            {activeDropdown === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                className="absolute right-0 mt-3 w-56 human-card p-1 shadow-xl z-[110]"
              >
                <div className="px-4 py-3 border-b border-border">
                  <p className="text-sm font-semibold truncate">{profile.name}</p>
                  <p className="text-[11px] text-muted-foreground truncate mt-0.5">{profile.email}</p>
                </div>
                <div className="p-1">
                  <button onClick={() => handleNav('profile')} className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted text-sm font-medium transition-colors">
                    <User size={14} /> Profile
                  </button>
                  <button onClick={() => handleNav('settings')} className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted text-sm font-medium transition-colors">
                    <Settings size={14} /> Settings
                  </button>
                  <div className="h-px bg-border my-1 mx-1" />
                  <button onClick={onReset} className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-danger hover:bg-danger/5 text-sm font-medium transition-colors">
                    <LogOut size={14} /> Reset Engine
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
