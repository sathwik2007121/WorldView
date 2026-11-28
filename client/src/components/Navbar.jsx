import React from 'react';
import { 
  Globe2, 
  Search, 
  Activity, 
  Layers, 
  Map as MapIcon,
  Maximize2, 
  Sparkles,
  Flame,
  Radio,
  Compass,
  Leaf
} from 'lucide-react';

export default function Navbar({ 
  stats, 
  activeView, 
  setActiveView, 
  globeMode, 
  setGlobeMode, 
  onOpenSearch 
}) {
  const GLOBE_MODES = [
    { id: 'standard', label: 'Photorealistic Earth' },
    { id: 'satellite', label: 'Satellite Topo' },
    { id: 'night', label: 'NASA Black Marble (Night)' },
    { id: 'weather', label: 'Atmosphere Dynamics' },
    { id: 'earthquakes', label: 'Seismic Ring' },
    { id: 'population', label: 'Population Biosphere' },
    { id: 'disasters', label: 'Hazard Surveillance' },
    { id: 'environmental', label: 'Climate Indicators' }
  ];

  return (
    <header className="h-16 border-b border-emerald-500/20 bg-[#030813]/90 backdrop-blur-2xl sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 select-none">
      {/* Brand Logo - Organic Planetary Design */}
      <div 
        onClick={() => setActiveView('landing')} 
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-sky-500 p-[1.5px] shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-all">
          <div className="w-full h-full bg-[#030813] rounded-[10px] flex items-center justify-center">
            <Globe2 className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
          </div>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-heading font-black tracking-tight text-white text-lg">WORLD<span className="text-emerald-400">VIEW</span></span>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              BIOSPHERE
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-200/50 uppercase tracking-widest -mt-0.5 hidden sm:block">The Living Earth, Without Borders</span>
        </div>
      </div>

      {/* Global Telemetry Live Ticker */}
      <div className="hidden lg:flex items-center gap-6 px-4 py-1.5 rounded-full bg-[#071526]/85 border border-emerald-500/20 text-xs font-mono shadow-sm">
        <div className="flex items-center gap-2">
          <Leaf className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-zinc-400 text-[10px]">LIVING POPULATION:</span>
          <span className="text-white font-bold">
            {stats?.worldPopulation ? (stats.worldPopulation / 1e9).toFixed(3) + 'B' : '8.192B'}
          </span>
        </div>
        <span className="text-emerald-500/30">|</span>
        <div className="flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-zinc-400 text-[10px]">USGS SEISMIC:</span>
          <span className="text-amber-400 font-bold">{stats?.activeEarthquakesTotal || '120'} Active</span>
        </div>
        <span className="text-emerald-500/30">|</span>
        <div className="flex items-center gap-1.5">
          <Flame className="w-3.5 h-3.5 text-rose-400" />
          <span className="text-zinc-400 text-[10px]">ATMOSPHERIC CO2:</span>
          <span className="text-rose-400 font-bold">{stats?.carbonDioxidePpm || '424.8'} ppm</span>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-3">
        {/* Universal Search trigger */}
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#071526] hover:bg-[#0c223c] border border-emerald-500/20 hover:border-emerald-400 text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-sm"
        >
          <Search className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden sm:inline">Search Earth...</span>
          <kbd className="hidden md:inline px-1.5 py-0.5 rounded bg-zinc-900 text-[10px] text-emerald-400 border border-emerald-500/20">⌘K</kbd>
        </button>

        {/* 2D Map Studio Button */}
        <button
          onClick={() => setActiveView('map')}
          className={`flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-xl border transition-all ${
            activeView === 'map'
              ? 'bg-emerald-500 text-zinc-950 border-emerald-400 font-bold shadow-md shadow-emerald-500/25'
              : 'bg-[#071526] text-emerald-300 border-emerald-500/25 hover:bg-emerald-500/10'
          }`}
        >
          <MapIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Map Studio</span>
        </button>

        {/* Globe Mode Selector */}
        <select
          value={globeMode}
          onChange={(e) => setGlobeMode(e.target.value)}
          className="bg-[#071526] border border-emerald-500/30 text-xs text-emerald-300 font-mono rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-400"
        >
          {GLOBE_MODES.map(m => (
            <option key={m.id} value={m.id} className="bg-[#071526] text-white">
              {m.label}
            </option>
          ))}
        </select>

        {/* Explore Earth Shortcut */}
        <button
          onClick={() => setActiveView(activeView === 'globe' ? 'landing' : 'globe')}
          className={`flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1.5 rounded-xl border transition-all ${
            activeView === 'globe'
              ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-zinc-950 border-emerald-400 shadow-lg shadow-emerald-500/30'
              : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25'
          }`}
        >
          <Globe2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{activeView === 'globe' ? 'Exit 3D' : '3D Globe'}</span>
        </button>
      </div>
    </header>
  );
}
