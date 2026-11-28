import React, { useState, useEffect } from 'react';
import { 
  Flag, 
  MapPin, 
  Users, 
  Maximize, 
  Languages, 
  Coins, 
  Clock, 
  Compass, 
  CloudSun, 
  Activity, 
  Search,
  ExternalLink
} from 'lucide-react';
import { api } from '../services/api';

export default function CountryExplorer({ countries = [], earthquakes = [], onFlyTo }) {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [capitalWeather, setCapitalWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);

  useEffect(() => {
    if (countries.length > 0 && !selectedCountry) {
      setSelectedCountry(countries[0]);
    }
  }, [countries]);

  useEffect(() => {
    if (selectedCountry) {
      loadCapitalWeather(selectedCountry);
    }
  }, [selectedCountry]);

  const loadCapitalWeather = async (country) => {
    setLoadingWeather(true);
    try {
      const data = await api.getWeather(country.latitude, country.longitude, `${country.capital}, ${country.name}`);
      setCapitalWeather(data);
    } catch (err) {
      console.warn('Weather load failed:', err);
    } finally {
      setLoadingWeather(false);
    }
  };

  const filtered = countries.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.capital.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Find nearby earthquakes within ~15 degrees
  const nearbyQuakes = selectedCountry ? earthquakes.filter(eq => {
    const dLat = Math.abs(eq.latitude - selectedCountry.latitude);
    const dLon = Math.abs(eq.longitude - selectedCountry.longitude);
    return (dLat * dLat + dLon * dLon) < 225; // ~15 deg radius
  }).slice(0, 4) : [];

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#00D9FF]/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] text-xs font-mono mb-2 border border-[#00D9FF]/20">
            <Flag className="w-3.5 h-3.5" />
            REST Countries Atlas
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Sovereign Country Explorer
          </h1>
          <p className="text-xs text-zinc-400 mt-1 font-mono">
            Demographic, spatial, geopolitical and real-time environmental telemetry across nations.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search country or capital..."
            className="w-full bg-[#111827] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder-zinc-500 font-mono focus:outline-none focus:border-[#00D9FF]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Country Selector Scroll List */}
        <div className="lg:col-span-4 glass-panel rounded-2xl p-4 max-h-[640px] overflow-y-auto space-y-2">
          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-2">
            Global Nations ({filtered.length})
          </div>
          {filtered.map((country) => (
            <button
              key={country.name}
              onClick={() => {
                setSelectedCountry(country);
                if (onFlyTo) onFlyTo({ latitude: country.latitude, longitude: country.longitude });
              }}
              className={`w-full p-3 rounded-xl text-left flex items-center justify-between transition-all ${
                selectedCountry?.name === country.name
                  ? 'bg-[#00D9FF]/15 border border-[#00D9FF] shadow-sm shadow-[#00D9FF]/20'
                  : 'bg-zinc-950/40 hover:bg-zinc-900 border border-white/[0.04]'
              }`}
            >
              <div className="flex items-center gap-3">
                <img 
                  src={country.flag} 
                  alt={country.name} 
                  className="w-6 h-4 object-cover rounded shadow-sm shrink-0 border border-white/20"
                />
                <div>
                  <div className="text-xs font-semibold text-white">{country.name}</div>
                  <div className="text-[10px] text-zinc-400 font-mono">Cap: {country.capital}</div>
                </div>
              </div>
              <span className="text-[10px] font-mono text-zinc-500">
                {(country.population / 1e6).toFixed(1)}M
              </span>
            </button>
          ))}
        </div>

        {/* Selected Country Deep-Dive Dossier */}
        {selectedCountry && (
          <div className="lg:col-span-8 space-y-6">
            {/* Top Country Banner */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border-[#00D9FF]/30 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedCountry.flag}
                    alt={selectedCountry.name}
                    className="w-16 h-11 object-cover rounded-lg shadow-xl border border-white/20 shrink-0"
                  />
                  <div>
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                      {selectedCountry.name}
                    </h2>
                    <div className="text-xs font-mono text-zinc-400 mt-1">
                      {selectedCountry.officialName}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onFlyTo && onFlyTo({ latitude: selectedCountry.latitude, longitude: selectedCountry.longitude })}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00D9FF] text-zinc-950 font-heading font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#00D9FF]/25 hover:bg-[#3867FF] hover:text-white transition-all self-start sm:self-center"
                >
                  <Compass className="w-4 h-4" />
                  <span>Orbit Globe Here</span>
                </button>
              </div>

              {/* Geographic Dossier Grid */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
                <div className="p-3.5 rounded-xl bg-[#05070B]/70 border border-white/[0.08]">
                  <div className="flex items-center gap-1.5 text-zinc-500 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#00D9FF]" />
                    <span>CAPITAL</span>
                  </div>
                  <div className="text-sm font-bold text-white">{selectedCountry.capital}</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5">{selectedCountry.continent}</div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#05070B]/70 border border-white/[0.08]">
                  <div className="flex items-center gap-1.5 text-zinc-500 mb-1">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    <span>POPULATION</span>
                  </div>
                  <div className="text-sm font-bold text-white">{selectedCountry.population.toLocaleString()}</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5">Citizens</div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#05070B]/70 border border-white/[0.08]">
                  <div className="flex items-center gap-1.5 text-zinc-500 mb-1">
                    <Maximize className="w-3.5 h-3.5 text-sky-400" />
                    <span>SURFACE AREA</span>
                  </div>
                  <div className="text-sm font-bold text-white">{selectedCountry.areaSqKm.toLocaleString()} km²</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5">Territory</div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#05070B]/70 border border-white/[0.08]">
                  <div className="flex items-center gap-1.5 text-zinc-500 mb-1">
                    <Coins className="w-3.5 h-3.5 text-amber-400" />
                    <span>CURRENCY</span>
                  </div>
                  <div className="text-sm font-bold text-white truncate">{selectedCountry.currencies?.[0] || 'N/A'}</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5">ISO Denomination</div>
                </div>
              </div>
            </div>

            {/* Live Weather in Capital + Nearby Earthquakes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Capital Live Weather */}
              <div className="glass-panel p-5 rounded-2xl border-[#00D9FF]/20 space-y-3 font-mono">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#00D9FF] flex items-center gap-1.5 font-bold">
                    <CloudSun className="w-4 h-4" />
                    WEATHER IN {selectedCountry.capital.toUpperCase()}
                  </span>
                  <span className="text-[10px] text-zinc-500">OPEN-METEO LIVE</span>
                </div>

                {loadingWeather ? (
                  <div className="py-6 text-center text-xs text-zinc-500">Loading live weather...</div>
                ) : capitalWeather ? (
                  <div className="space-y-2">
                    <div className="text-3xl font-heading font-extrabold text-white">
                      {capitalWeather.current?.temperatureC?.toFixed(1)}°C
                    </div>
                    <div className="text-xs text-zinc-300">
                      {capitalWeather.current?.condition} • Humidity: {capitalWeather.current?.humidity}%
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      Wind: {capitalWeather.current?.windSpeedKmH} km/h • Pressure: {capitalWeather.current?.pressureHPa} hPa
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Nearby Earthquakes */}
              <div className="glass-panel p-5 rounded-2xl border-[#00D9FF]/20 space-y-3 font-mono">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-amber-400 flex items-center gap-1.5 font-bold">
                    <Activity className="w-4 h-4" />
                    NEARBY SEISMIC ACTIVITY
                  </span>
                  <span className="text-[10px] text-zinc-500">USGS LIVE</span>
                </div>

                {nearbyQuakes.length === 0 ? (
                  <div className="py-6 text-center text-xs text-zinc-500">No major earthquakes near borders in past 24h.</div>
                ) : (
                  <div className="space-y-2">
                    {nearbyQuakes.map(eq => (
                      <div key={eq.id} className="p-2 rounded-lg bg-zinc-950/60 border border-white/[0.04] flex items-center justify-between text-xs">
                        <span className="font-bold text-amber-400">M {eq.magnitude}</span>
                        <span className="text-zinc-300 truncate max-w-[140px]">{eq.place}</span>
                        <span className="text-[10px] text-zinc-500">{eq.depthKm}km</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
