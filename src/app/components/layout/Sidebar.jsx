import { 
  LayoutDashboard, 
  Settings, 
  User, 
  PieChart, 
  Target, 
  LogOut, 
  Clock 
} from "lucide-react";

const SidebarItem = ({ icon: Icon, label, active = false, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 group ${
    active 
      ? "bg-primary/5 text-primary" 
      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
  }`}>
    <Icon size={16} className={active ? "text-primary" : "text-muted-foreground group-hover:text-foreground transition-colors"} />
    <span className={`text-[13px] font-medium ${active ? "opacity-100" : "opacity-70 group-hover:opacity-100"}`}>
      {label}
    </span>
  </div>
);

export default function Sidebar({ activeTab, setActiveTab, onLogoClick }) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "analytics", label: "Analytics", icon: PieChart },
    { id: "goals", label: "Goals", icon: Target },
    { id: "profile", label: "Profile", icon: User },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card/30 p-6 relative z-50">
      <div className="mb-10 px-3">
        <button 
          onClick={onLogoClick}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-primary-foreground font-serif font-black text-xs">
            C
          </div>
          <span className="text-lg font-serif font-bold tracking-tight">
            Chrono
          </span>
        </button>
      </div>

      <nav className="flex-1 space-y-1">
        <div className="px-3 mb-4">
          <p className="text-[11px] font-semibold text-muted-foreground/40 uppercase tracking-widest">Main Menu</p>
        </div>
        {tabs.map((tab) => (
          <SidebarItem 
            key={tab.id}
            icon={tab.icon} 
            label={tab.label} 
            active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          />
        ))}
      </nav>

      <div className="pt-6 border-t border-border">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-danger hover:bg-danger/5 transition-all">
          <LogOut size={16} />
          <span className="text-[13px] font-medium">Log out</span>
        </button>
      </div>
    </aside>
  );
}
