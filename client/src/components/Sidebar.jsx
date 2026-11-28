import React from 'react';
import { 
  Compass, 
  Globe2, 
  Map as MapIcon,
  Flame, 
  Activity, 
  CloudSun, 
  Newspaper, 
  Flag, 
  BarChart3, 
  Sparkles, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Radio,
  Leaf
} from 'lucide-react';

export default function Sidebar({ activeView, setActiveView, isCollapsed, setIsCollapsed }) {
  const MENU_ITEMS = [
    { id: 'overview', label: 'Overview', icon: Compass },
    { id: 'globe', label: '3D Earth Studio', icon: Globe2, badge: 'NASA 3D' },
    { id: 'map', label: 'Interactive Maps', icon: MapIcon, badge: 'All Maps' },
    { id: 'events', label: 'Live Events', icon: Radio, badge: 'Live' },
    { id: 'earthquakes', label: 'Earthquakes', icon: Activity, badge: 'USGS' },
    { id: 'weather', label: 'Weather', icon: CloudSun, badge: 'Meteo' },
    { id: 'news', label: 'Global News', icon: Newspaper },
    { id: 'countries', label: 'Country Explorer', icon: Flag },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'ai', label: 'AI Intelligence', icon: Sparkles, badge: 'Gemini' },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside 
      className={`border-r border-emerald-500/15 bg-[#040a16]/95 backdrop-blur-2xl flex flex-col justify-between shrink-0 h-[calc(100vh-4rem)] sticky top-16 transition-all duration-300 z-30 select-none ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Top Menu */}
      <div className="p-3 space-y-1 overflow-y-auto">
        {!isCollapsed && (
          <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-emerald-400/60 font-semibold flex items-center justify-between">
            <span>Biosphere Telemetry</span>
            <Leaf className="w-3 h-3 text-emerald-400" />
          </div>
        )}

        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              title={isCollapsed ? item.label : ''}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-2' : 'justify-between px-3.5'} py-2.5 rounded-xl text-xs font-mono transition-all group ${
                isActive 
                  ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-500/15 font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-emerald-500/[0.06]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-400' : 'text-zinc-400 group-hover:text-emerald-300'}`} />
                {!isCollapsed && <span>{item.label}</span>}
              </div>

              {!isCollapsed && item.badge && (
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono ${
                  isActive 
                    ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/30' 
                    : 'bg-zinc-900 text-zinc-400 group-hover:bg-zinc-800'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Collapse Toggle Footer */}
      <div className="p-3 border-t border-emerald-500/15 flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>LIVING SENSOR GRID</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-xl bg-[#071526] hover:bg-[#0c223c] text-emerald-400 border border-emerald-500/20 transition-colors mx-auto"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
}
