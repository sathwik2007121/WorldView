import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Key, 
  Radio, 
  Database, 
  Sparkles, 
  Save, 
  Check, 
  Sliders, 
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

export default function SettingsView() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('worldview_gemini_key') || '');
  const [saved, setSaved] = useState(false);
  const [refreshInterval, setRefreshInterval] = useState('120');
  const [globeQuality, setGlobeQuality] = useState('high');

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('worldview_gemini_key', apiKey.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="pb-6 border-b border-[#00D9FF]/15">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] text-xs font-mono mb-2 border border-[#00D9FF]/20">
          <SettingsIcon className="w-3.5 h-3.5" />
          Station Telemetry Configuration
        </div>
        <h1 className="font-heading text-2xl font-bold text-white tracking-tight">
          System Preferences & API Keys
        </h1>
        <p className="text-xs text-zinc-400 mt-1 font-mono">
          Manage Gemini intelligence credentials, USGS polling intervals, and 3D rendering profiles.
        </p>
      </div>

      {/* Gemini API Key Configuration */}
      <div className="glass-panel p-6 rounded-2xl border-[#00D9FF]/25 space-y-4">
        <div className="flex items-center gap-2.5">
          <Key className="w-4 h-4 text-[#00D9FF]" />
          <h2 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
            Google Gemini API Key
          </h2>
        </div>
        <p className="text-xs text-zinc-400 leading-relaxed font-sans">
          Connect your Gemini API key to activate live generative intelligence for the <strong>AI Global Analyst</strong> and <strong>"UNDERSTAND THIS EVENT"</strong> synthesis. If omitted, WORLDVIEW operates in its deterministic planetary intelligence model.
        </p>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1.5">GEMINI_API_KEY</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full bg-[#05070B] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-600 font-mono focus:outline-none focus:border-[#00D9FF]"
            />
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00D9FF] text-zinc-950 font-heading font-bold text-xs uppercase tracking-wider shadow-md shadow-[#00D9FF]/20 transition-all hover:bg-[#3867FF] hover:text-white"
          >
            {saved ? <Check className="w-3.5 h-3.5 text-emerald-950" /> : <Save className="w-3.5 h-3.5" />}
            <span>{saved ? 'Key Synchronized' : 'Save Credentials'}</span>
          </button>
        </form>
      </div>

      {/* Feed Polling & Quality Preferences */}
      <div className="glass-panel p-6 rounded-2xl border-[#00D9FF]/25 space-y-4">
        <div className="flex items-center gap-2.5">
          <Sliders className="w-4 h-4 text-emerald-400" />
          <h2 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
            Telemetry & 3D Performance Profiles
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1.5">USGS Stream Polling Interval</label>
            <select
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(e.target.value)}
              className="w-full bg-[#05070B] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-zinc-200 font-mono focus:outline-none"
            >
              <option value="60">60 Seconds (High Frequency)</option>
              <option value="120">120 Seconds (Balanced Default)</option>
              <option value="300">300 Seconds (Conserve Bandwidth)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1.5">Three.js Shading Profile</label>
            <select
              value={globeQuality}
              onChange={(e) => setGlobeQuality(e.target.value)}
              className="w-full bg-[#05070B] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-zinc-200 font-mono focus:outline-none"
            >
              <option value="high">High Fidelity (Atmosphere Glow + Dynamic Shadows)</option>
              <option value="medium">Medium Fidelity (Smooth Framerate)</option>
              <option value="low">Battery Saver Mode</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
