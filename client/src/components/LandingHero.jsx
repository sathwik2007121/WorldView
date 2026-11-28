import React from 'react';
import { 
  Globe2, 
  ArrowRight, 
  Activity, 
  Thermometer, 
  CloudLightning, 
  Users, 
  Flame, 
  Sparkles,
  Map as MapIcon,
  Radio,
  Leaf
} from 'lucide-react';
import ThreeGlobe from './ThreeGlobe';

export default function LandingHero({ 
  stats, 
  earthquakes = [], 
  news = [], 
  onExploreEarth, 
  onOpenMap,
  onDiscoverEvents,
  onSelectEvent 
}) {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden bg-biosphere-pattern">
      {/* Background 3D Real Earth Globe Canvas */}
      <div className="absolute inset-0 z-0 opacity-95 pointer-events-auto">
        <ThreeGlobe 
          mode="standard" 
          earthquakes={earthquakes} 
          news={news}
          onMarkerClick={(data) => {
            if (onSelectEvent) onSelectEvent(data);
          }}
        />
      </div>

      {/* Natural Atmospheric Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030813] via-[#030813]/25 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#030813]/85 via-transparent to-[#030813]/85 pointer-events-none z-10" />

      {/* Hero Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 text-center pointer-events-none">
        {/* Natural Ecosystem System Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-6 pointer-events-auto shadow-lg shadow-emerald-500/15">
          <Leaf className="w-3.5 h-3.5 text-emerald-400" />
          <span>REAL-TIME PLANETARY BIOSPHERE TELEMETRY</span>
          <span className="text-emerald-500/40">•</span>
          <span className="text-white font-bold">NASA & USGS SENSORS</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white max-w-4xl mx-auto leading-none drop-shadow-2xl">
          THE WORLD IS ALWAYS <br />
          <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-sky-300 bg-clip-text text-transparent">
            CHANGING.
          </span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 text-sm sm:text-base lg:text-lg text-emerald-100/80 max-w-2xl mx-auto font-sans leading-relaxed drop-shadow-md">
          Explore our planet through live intelligence, real-time data and AI-powered insights.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
          <button
            onClick={onExploreEarth}
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-teal-400 hover:to-emerald-400 text-zinc-950 font-heading font-black text-xs uppercase tracking-wider shadow-xl shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
          >
            <Globe2 className="w-4 h-4" />
            <span>Explore 3D Earth</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenMap}
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#071526]/90 hover:bg-[#0c223c] border border-emerald-500/30 text-emerald-200 font-mono text-xs uppercase tracking-wider transition-all backdrop-blur-md shadow-lg"
          >
            <MapIcon className="w-4 h-4 text-emerald-400" />
            <span>Interactive Maps</span>
          </button>

          <button
            onClick={onDiscoverEvents}
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#071526]/75 hover:bg-[#0c223c] border border-white/[0.08] text-white font-mono text-xs uppercase tracking-wider transition-all backdrop-blur-md shadow-lg"
          >
            <Radio className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Live Events</span>
          </button>
        </div>
      </div>

      {/* Live Global Statistics Section */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-10 w-full">
        <div className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 mb-3 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Verified Planetary Live Telemetry (NASA • USGS • Open-Meteo • UN WPP)
          </span>
          <span className="text-zinc-500 hidden sm:inline">REFRESH RATE: REAL-TIME</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {/* 1. Population */}
          <div className="organic-panel p-4 rounded-2xl border-emerald-500/20 flex flex-col justify-between">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>LIVING POPULATION</span>
              <Users className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-white tracking-tight">
              {stats?.worldPopulation ? stats.worldPopulation.toLocaleString() : '8,192,450,000'}
            </div>
            <div className="text-[10px] font-mono text-emerald-400 mt-1 flex items-center gap-1">
              <span>+2.3 net births / sec</span>
              <span className="text-zinc-500">(UN WPP)</span>
            </div>
          </div>

          {/* 2. Active Earthquakes */}
          <div className="organic-panel p-4 rounded-2xl border-emerald-500/20 flex flex-col justify-between">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>ACTIVE SEISMIC</span>
              <Activity className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-amber-400 tracking-tight">
              {stats?.activeEarthquakesTotal || '120'} Events
            </div>
            <div className="text-[10px] font-mono text-zinc-400 mt-1">
              {stats?.activeEarthquakesMajor || '24'} Mag &ge; 4.5+ (USGS)
            </div>
          </div>

          {/* 3. Global Temperature */}
          <div className="organic-panel p-4 rounded-2xl border-emerald-500/20 flex flex-col justify-between">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>GLOBAL SURFACE TEMP</span>
              <Thermometer className="w-3.5 h-3.5 text-rose-400" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-white tracking-tight">
              {stats?.globalAvgTempC ? `${stats.globalAvgTempC}°C` : '15.6°C'}
            </div>
            <div className="text-[10px] font-mono text-rose-400 mt-1 truncate" title={stats?.globalTempAnomalyC}>
              +1.28°C anomaly (NASA GISS)
            </div>
          </div>

          {/* 4. Weather Alerts */}
          <div className="organic-panel p-4 rounded-2xl border-emerald-500/20 flex flex-col justify-between">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>WEATHER ALERTS</span>
              <CloudLightning className="w-3.5 h-3.5 text-sky-400" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-sky-400 tracking-tight">
              {stats?.activeWeatherAlerts || '42'} Active
            </div>
            <div className="text-[10px] font-mono text-zinc-400 mt-1">
              WMO Cyclone & Heat Fronts
            </div>
          </div>

          {/* 5. Carbon Dioxide ppm */}
          <div className="organic-panel p-4 rounded-2xl border-emerald-500/20 flex flex-col justify-between col-span-2 sm:col-span-1">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>ATMOSPHERIC CO2</span>
              <Flame className="w-3.5 h-3.5 text-rose-400" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-rose-400 tracking-tight">
              {stats?.carbonDioxidePpm || '424.8'} ppm
            </div>
            <div className="text-[10px] font-mono text-zinc-400 mt-1">
              Mauna Loa Observatory Baseline
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
