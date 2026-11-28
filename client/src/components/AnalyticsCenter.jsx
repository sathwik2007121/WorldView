import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Activity, 
  Globe2, 
  Flame, 
  Layers, 
  Calendar,
  Thermometer
} from 'lucide-react';

export default function AnalyticsCenter({ stats, earthquakes = [] }) {
  // Aggregate real earthquakes by magnitude bands
  const magBands = {
    'M2.5 - M3.9 (Minor)': earthquakes.filter(e => e.magnitude >= 2.5 && e.magnitude < 4.0).length,
    'M4.0 - M4.9 (Light)': earthquakes.filter(e => e.magnitude >= 4.0 && e.magnitude < 5.0).length,
    'M5.0 - M5.9 (Moderate)': earthquakes.filter(e => e.magnitude >= 5.0 && e.magnitude < 6.0).length,
    'M6.0+ (Strong/Major)': earthquakes.filter(e => e.magnitude >= 6.0).length
  };

  // Historical Decadal Surface Temperature Anomalies (°C vs 1951-1980 Baseline, NASA GISS)
  const tempTrends = [
    { year: '1980', anomaly: 0.26 },
    { year: '1990', anomaly: 0.45 },
    { year: '2000', anomaly: 0.61 },
    { year: '2010', anomaly: 0.72 },
    { year: '2020', anomaly: 1.02 },
    { year: '2024', anomaly: 1.28 }
  ];

  // Global Population by Continent (Millions, UN WPP)
  const populationDistribution = [
    { continent: 'Asia', popM: 4780, pct: 58.5, color: '#00D9FF' },
    { continent: 'Africa', popM: 1460, pct: 17.8, color: '#3867FF' },
    { continent: 'Europe', popM: 740, pct: 9.0, color: '#10B981' },
    { continent: 'North America', popM: 600, pct: 7.3, color: '#F59E0B' },
    { continent: 'South America', popM: 430, pct: 5.2, color: '#EC4899' },
    { continent: 'Oceania', popM: 45, pct: 0.6, color: '#8B5CF6' }
  ];

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#00D9FF]/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] text-xs font-mono mb-2 border border-[#00D9FF]/20">
            <BarChart3 className="w-3.5 h-3.5" />
            Planetary Analytics Core
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Planetary Telemetry & Trend Analytics
          </h1>
          <p className="text-xs text-zinc-400 mt-1 font-mono">
            Empirical datasets compiled across NASA GISS, USGS Earthquake Hazards, and UN Demographic models.
          </p>
        </div>

        <div className="text-xs font-mono text-zinc-500">
          Source: NASA GISTEMP • USGS • UN Population Division
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Global Temperature Anomaly */}
        <div className="glass-panel p-6 rounded-2xl border-[#00D9FF]/20 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-rose-400" />
              <h3 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
                Decadal Global Temperature Anomaly (°C)
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
              +1.28°C Current
            </span>
          </div>

          <div className="h-56 flex items-end justify-between gap-4 pt-6 px-2">
            {tempTrends.map((t, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[11px] font-mono text-rose-300 font-bold">+{t.anomaly}°</span>
                <div
                  style={{ height: `${(t.anomaly / 1.5) * 100}%` }}
                  className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-[#3867FF] to-rose-500 transition-all shadow-md shadow-rose-500/20"
                />
                <span className="text-[10px] font-mono text-zinc-400">{t.year}</span>
              </div>
            ))}
          </div>

          <p className="text-[11px] font-mono text-zinc-500 pt-2 border-t border-white/[0.06]">
            Baseline: 1951-1980 mean temperature. Data verified via NASA Goddard Institute for Space Studies.
          </p>
        </div>

        {/* Chart 2: Earthquake Frequency Distribution */}
        <div className="glass-panel p-6 rounded-2xl border-[#00D9FF]/20 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <h3 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
                USGS Seismic Frequency Distribution
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
              Live Feed
            </span>
          </div>

          <div className="space-y-3 pt-2">
            {Object.entries(magBands).map(([band, count], idx) => {
              const maxCount = Math.max(...Object.values(magBands), 1);
              const pct = (count / maxCount) * 100;
              return (
                <div key={idx} className="space-y-1 font-mono text-xs">
                  <div className="flex items-center justify-between text-zinc-300">
                    <span>{band}</span>
                    <span className="font-bold text-[#00D9FF]">{count} events</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-zinc-900 overflow-hidden border border-white/[0.04]">
                    <div
                      style={{ width: `${Math.max(5, pct)}%` }}
                      className={`h-full rounded-full transition-all duration-500 ${
                        idx === 3 ? 'bg-rose-500' : idx === 2 ? 'bg-amber-400' : 'bg-[#00D9FF]'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] font-mono text-zinc-500 pt-3 border-t border-white/[0.06]">
            Aggregate count of real-time seismic occurrences retrieved from USGS within active observation cycle.
          </p>
        </div>

        {/* Chart 3: Planetary Population by Continent */}
        <div className="glass-panel p-6 rounded-2xl border-[#00D9FF]/20 space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-[#00D9FF]" />
              <h3 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
                Global Population Share by Continental Bloc (Millions)
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/20">
              8.19 Billion Total
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {populationDistribution.map((c) => (
              <div key={c.continent} className="p-4 rounded-xl bg-[#05070B]/80 border border-white/[0.06] font-mono">
                <div className="text-[11px] text-zinc-400 uppercase font-semibold">{c.continent}</div>
                <div className="text-xl font-bold text-white mt-1">{c.popM.toLocaleString()}M</div>
                <div className="text-xs font-bold mt-1" style={{ color: c.color }}>{c.pct}% share</div>
                <div className="w-full h-1.5 rounded-full bg-zinc-900 mt-2 overflow-hidden">
                  <div style={{ width: `${c.pct}%`, backgroundColor: c.color }} className="h-full rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
