import React, { useState } from 'react';
import { 
  Globe2, 
  Layers, 
  Compass, 
  Crosshair, 
  Activity, 
  Thermometer, 
  Radio, 
  Eye, 
  EyeOff,
  Maximize2,
  Sliders,
  ChevronRight,
  Sparkles,
  Map as MapIcon,
  Leaf
} from 'lucide-react';
import ThreeGlobe from './ThreeGlobe';

export default function GlobeStudioView({ 
  globeMode, 
  setGlobeMode, 
  earthquakes = [], 
  news = [], 
  selectedLocation, 
  setSelectedLocation,
  onOpenMap
}) {
  const [hudVisible, setHudVisible] = useState(true);

  const MODES = [
    { id: 'standard', name: 'Photorealistic NASA Earth', desc: 'Real NASA Blue Marble texture with live dynamic clouds' },
    { id: 'satellite', name: 'Satellite Biosphere', desc: 'High-contrast topographic land & vegetation relief' },
    { id: 'night', name: 'NASA Black Marble (Night)', desc: 'Actual orbital city night lights & metropolitan radiance' },
    { id: 'weather', name: 'Atmosphere Dynamics', desc: 'Dense rotating cloud covers & atmospheric layers' },
    { id: 'earthquakes', name: 'Seismic Ring Arrays', desc: 'Real-time USGS magnitude & depth hypocenter rings' },
    { id: 'population', name: 'Population Biosphere', desc: 'Ecosystem human distribution epicenters' },
    { id: 'disasters', name: 'Hazard Surveillance', desc: 'Active storms, quakes, and thermal hotspots' },
    { id: 'environmental', name: 'Climate Indicators', desc: 'Surface thermal shifts & ocean currents' }
  ];

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] overflow-hidden bg-[#030813]">
      {/* 3D Real Earth Globe Canvas */}
      <ThreeGlobe
        mode={globeMode}
        earthquakes={earthquakes}
        news={news}
        selectedLocation={selectedLocation}
        onMarkerClick={(data) => {
          if (data.data) {
            setSelectedLocation(data.data.coordinates || { latitude: data.data.latitude, longitude: data.data.longitude });
          }
        }}
      />

      {/* Floating HUD Header Controls */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="organic-panel px-4 py-2 rounded-2xl border-emerald-500/25 flex items-center gap-3 pointer-events-auto shadow-2xl">
          <div className="p-1 rounded-lg bg-emerald-500/15 text-emerald-400">
            <Globe2 className="w-4 h-4" />
          </div>
          <div className="font-mono text-xs">
            <span className="text-zinc-400">ACTIVE LAYER: </span>
            <span className="text-emerald-400 font-bold uppercase">{globeMode}</span>
          </div>
          <span className="text-emerald-500/30">|</span>
          <button
            onClick={onOpenMap}
            className="flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 font-mono"
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Switch to 2D Maps</span>
          </button>
        </div>

        <button
          onClick={() => setHudVisible(!hudVisible)}
          className="organic-panel p-2 rounded-xl border-emerald-500/20 text-zinc-400 hover:text-white pointer-events-auto transition-colors"
          title={hudVisible ? 'Hide HUD Panels' : 'Show HUD Panels'}
        >
          {hudVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>

      {/* Right-Hand Real Earth Layer Selector Panel */}
      {hudVisible && (
        <div className="absolute top-20 right-4 z-20 w-72 organic-panel p-3.5 rounded-2xl border-emerald-500/25 space-y-2 pointer-events-auto shadow-2xl">
          <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold flex items-center justify-between">
            <span>NASA EARTH LAYERS</span>
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
          </div>

          <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1">
            {MODES.map((m) => {
              const isActive = globeMode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setGlobeMode(m.id)}
                  className={`w-full p-2.5 rounded-xl text-left transition-all ${
                    isActive
                      ? 'bg-emerald-500/20 border border-emerald-400 text-white shadow-sm shadow-emerald-500/20'
                      : 'bg-[#030813]/60 hover:bg-[#071526] border border-white/[0.04] text-zinc-300'
                  }`}
                >
                  <div className="text-xs font-mono font-bold flex items-center justify-between">
                    <span className={isActive ? 'text-emerald-300' : 'text-zinc-200'}>{m.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>}
                  </div>
                  <div className="text-[10px] font-mono text-zinc-400 mt-0.5 line-clamp-1">{m.desc}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom Telemetry Target Bar */}
      {hudVisible && selectedLocation && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 organic-panel px-6 py-3 rounded-2xl border-emerald-500/40 shadow-2xl flex items-center gap-6 pointer-events-auto font-mono text-xs">
          <div className="flex items-center gap-2">
            <Crosshair className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-zinc-400 text-[11px]">COORDINATE LOCK:</span>
            <span className="text-white font-bold">
              {(selectedLocation.latitude || selectedLocation.lat || 0).toFixed(2)}°N,{' '}
              {(selectedLocation.longitude || selectedLocation.lon || 0).toFixed(2)}°E
            </span>
          </div>
          <span className="text-zinc-600">|</span>
          <button
            onClick={() => setSelectedLocation(null)}
            className="text-[10px] text-zinc-400 hover:text-white uppercase font-bold"
          >
            Clear Focus
          </button>
        </div>
      )}

      {/* Touch/Mouse Navigation Instructions */}
      <div className="absolute bottom-6 left-6 z-10 organic-panel px-3.5 py-1.5 rounded-xl border-emerald-500/15 text-[10px] font-mono text-emerald-200/70 pointer-events-none hidden md:block">
        Left Click + Drag: Rotate 3D Earth • Scroll Wheel: Zoom • Click Marker: Lock Coordinates
      </div>
    </div>
  );
}
