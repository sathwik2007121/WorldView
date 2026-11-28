import React, { useState } from 'react';
import { 
  Activity, 
  Filter, 
  MapPin, 
  Clock, 
  Layers, 
  Compass, 
  ChevronRight, 
  AlertTriangle,
  Radio,
  ExternalLink
} from 'lucide-react';

export default function EarthquakeTracker({ earthquakes = [], onSelectEarthquake }) {
  const [minMagnitude, setMinMagnitude] = useState(2.5);
  const [searchRegion, setSearchRegion] = useState('');
  const [sortBy, setSortBy] = useState('time'); // 'time' | 'magnitude' | 'depth'

  const filtered = earthquakes
    .filter(eq => eq.magnitude >= minMagnitude)
    .filter(eq => eq.place.toLowerCase().includes(searchRegion.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'magnitude') return b.magnitude - a.magnitude;
      if (sortBy === 'depth') return b.depthKm - a.depthKm;
      return new Date(b.time) - new Date(a.time);
    });

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#00D9FF]/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] text-xs font-mono mb-2 border border-[#00D9FF]/20">
            <Activity className="w-3.5 h-3.5" />
            USGS Global Seismic Array
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Real-Time Earthquake Monitoring
          </h1>
          <p className="text-xs text-zinc-400 mt-1 font-mono">
            Direct telemetry integration with the United States Geological Survey (USGS).
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-zinc-500">FEED STATUS:</span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            LIVE STREAMING ({filtered.length} ACTIVE)
          </span>
        </div>
      </div>

      {/* Filter and Control Bar */}
      <div className="glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchRegion}
            onChange={(e) => setSearchRegion(e.target.value)}
            placeholder="Filter by region (e.g. Japan, California)..."
            className="w-full bg-[#111827] border border-white/[0.08] rounded-lg px-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 font-mono focus:outline-none focus:border-[#00D9FF]"
          />
        </div>

        {/* Magnitude Filter Buttons */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-zinc-400 text-[11px]">MAGNITUDE:</span>
          {[
            { label: 'All (2.5+)', val: 2.5 },
            { label: '4.0+ Moderate', val: 4.0 },
            { label: '5.5+ Strong', val: 5.5 },
            { label: '6.5+ Major', val: 6.5 }
          ].map(m => (
            <button
              key={m.val}
              onClick={() => setMinMagnitude(m.val)}
              className={`px-2.5 py-1 rounded text-[11px] transition-all ${
                minMagnitude === m.val
                  ? 'bg-[#00D9FF] text-zinc-950 font-bold'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-zinc-400 text-[11px]">SORT BY:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#111827] border border-white/[0.08] text-xs text-zinc-200 font-mono rounded px-2.5 py-1 focus:outline-none"
          >
            <option value="time">Latest Time</option>
            <option value="magnitude">Highest Magnitude</option>
            <option value="depth">Hypocenter Depth</option>
          </select>
        </div>
      </div>

      {/* Earthquakes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((eq) => (
          <div
            key={eq.id}
            onClick={() => onSelectEarthquake && onSelectEarthquake(eq)}
            className="glass-panel p-5 rounded-xl border-[#00D9FF]/20 hover:border-[#00D9FF] cursor-pointer transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded uppercase ${
                  eq.magnitude >= 6.0
                    ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    : eq.magnitude >= 4.5
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-[#00D9FF]/20 text-[#00D9FF] border border-[#00D9FF]/30'
                }`}>
                  M {eq.magnitude.toFixed(1)} {eq.severity}
                </span>

                {eq.tsunami && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center gap-1 animate-pulse">
                    <AlertTriangle className="w-3 h-3 text-rose-400" />
                    TSUNAMI WATCH
                  </span>
                )}
              </div>

              <h3 className="text-sm font-semibold text-white group-hover:text-[#00D9FF] transition-colors line-clamp-1">
                {eq.place}
              </h3>

              <div className="mt-3 space-y-1.5 text-xs font-mono text-zinc-400">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Hypocenter Depth:</span>
                  <span className="text-zinc-200 font-semibold">{eq.depthKm} km</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Coordinates:</span>
                  <span className="text-[#00D9FF]">{eq.latitude.toFixed(2)}°, {eq.longitude.toFixed(2)}°</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Recorded:</span>
                  <span className="text-zinc-400">{new Date(eq.time).toLocaleTimeString()} ({new Date(eq.time).toLocaleDateString()})</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#00D9FF]">
              <span className="group-hover:underline">Orbit Globe to Coordinates</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
