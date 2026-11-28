import React, { useState, useEffect } from 'react';
import { 
  CloudSun, 
  Wind, 
  Droplets, 
  Gauge, 
  Compass, 
  Search, 
  Calendar, 
  Sun, 
  CloudRain, 
  Snowflake,
  CloudLightning,
  Clock,
  MapPin
} from 'lucide-react';
import { api } from '../services/api';

const CITIES = [
  { name: 'Tokyo, Japan', lat: 35.6762, lon: 139.6503 },
  { name: 'New York, USA', lat: 40.7128, lon: -74.0060 },
  { name: 'London, UK', lat: 51.5074, lon: -0.1278 },
  { name: 'Reykjavik, Iceland', lat: 64.1466, lon: -21.9426 },
  { name: 'Sydney, Australia', lat: -33.8688, lon: 151.2093 },
  { name: 'São Paulo, Brazil', lat: -23.5505, lon: -46.6333 },
  { name: 'New Delhi, India', lat: 28.6139, lon: 77.2090 },
  { name: 'Cairo, Egypt', lat: 30.0444, lon: 31.2357 }
];

export default function WeatherIntelligence({ onFlyTo }) {
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWeather(selectedCity.lat, selectedCity.lon, selectedCity.name);
  }, [selectedCity]);

  const loadWeather = async (lat, lon, name) => {
    try {
      setLoading(true);
      const data = await api.getWeather(lat, lon, name);
      setWeatherData(data);
      if (onFlyTo) onFlyTo({ latitude: lat, longitude: lon });
    } catch (err) {
      console.warn('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const curr = weatherData?.current || {};

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#00D9FF]/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] text-xs font-mono mb-2 border border-[#00D9FF]/20">
            <CloudSun className="w-3.5 h-3.5" />
            Open-Meteo Atmospheric Observation
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Planetary Weather Intelligence
          </h1>
          <p className="text-xs text-zinc-400 mt-1 font-mono">
            High-resolution numerical weather prediction models and live ground telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
          <Clock className="w-3.5 h-3.5 text-[#00D9FF]" />
          <span>Observed: {weatherData?.observationTime ? new Date(weatherData.observationTime).toUTCString() : 'Active'}</span>
        </div>
      </div>

      {/* Preset Global Cities Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {CITIES.map((city) => (
          <button
            key={city.name}
            onClick={() => setSelectedCity(city)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono shrink-0 transition-all ${
              selectedCity.name === city.name
                ? 'bg-[#00D9FF] text-zinc-950 font-bold shadow-md shadow-[#00D9FF]/20'
                : 'glass-panel text-zinc-400 hover:text-white hover:border-[#00D9FF]/40'
            }`}
          >
            {city.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="p-16 text-center text-xs font-mono text-zinc-500">
          Syncing atmospheric simulation data from Open-Meteo...
        </div>
      ) : (
        <div className="space-y-6">
          {/* Main Current Conditions Banner */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border-[#00D9FF]/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#00D9FF]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#00D9FF]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{weatherData?.location}</span>
                  <span className="text-zinc-600">•</span>
                  <span>{weatherData?.coordinates?.latitude.toFixed(2)}°, {weatherData?.coordinates?.longitude.toFixed(2)}°</span>
                </div>
                <div className="text-5xl sm:text-6xl font-heading font-extrabold text-white mt-3">
                  {curr.temperatureC?.toFixed(1)}°C
                </div>
                <div className="text-sm font-mono text-zinc-300 mt-1">
                  {curr.condition} • Feels like {curr.feelsLikeC?.toFixed(1)}°C
                </div>
              </div>

              {/* Weather Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
                <div className="p-3 rounded-xl bg-[#05070B]/70 border border-white/[0.08]">
                  <div className="flex items-center gap-2 text-zinc-500 mb-1">
                    <Wind className="w-3.5 h-3.5 text-[#00D9FF]" />
                    <span>WIND SPEED</span>
                  </div>
                  <div className="text-base font-bold text-white">{curr.windSpeedKmH} km/h</div>
                  <div className="text-[10px] text-zinc-400 mt-0.5">Dir: {curr.windDirectionDeg}°</div>
                </div>

                <div className="p-3 rounded-xl bg-[#05070B]/70 border border-white/[0.08]">
                  <div className="flex items-center gap-2 text-zinc-500 mb-1">
                    <Droplets className="w-3.5 h-3.5 text-sky-400" />
                    <span>HUMIDITY</span>
                  </div>
                  <div className="text-base font-bold text-white">{curr.humidity}%</div>
                  <div className="text-[10px] text-zinc-400 mt-0.5">Precip: {curr.precipitationMm} mm</div>
                </div>

                <div className="p-3 rounded-xl bg-[#05070B]/70 border border-white/[0.08]">
                  <div className="flex items-center gap-2 text-zinc-500 mb-1">
                    <Gauge className="w-3.5 h-3.5 text-emerald-400" />
                    <span>PRESSURE</span>
                  </div>
                  <div className="text-base font-bold text-white">{curr.pressureHPa} hPa</div>
                  <div className="text-[10px] text-zinc-400 mt-0.5">Barometric MSL</div>
                </div>

                <div className="p-3 rounded-xl bg-[#05070B]/70 border border-white/[0.08]">
                  <div className="flex items-center gap-2 text-zinc-500 mb-1">
                    <CloudSun className="w-3.5 h-3.5 text-amber-400" />
                    <span>WMO CODE</span>
                  </div>
                  <div className="text-base font-bold text-amber-400">{curr.weatherCode}</div>
                  <div className="text-[10px] text-zinc-400 mt-0.5">{curr.condition}</div>
                </div>
              </div>
            </div>
          </div>

          {/* 7-Day Forecast */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#00D9FF] mb-3 flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>Multi-Day Meteorological Projection</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {(weatherData?.forecast || []).map((day, idx) => (
                <div key={idx} className="glass-panel p-3.5 rounded-xl border-[#00D9FF]/15 text-center font-mono">
                  <div className="text-[11px] text-zinc-400 font-semibold">{day.date}</div>
                  <div className="text-sm font-bold text-white my-2">{day.condition}</div>
                  <div className="flex items-center justify-center gap-2 text-xs">
                    <span className="text-[#00D9FF] font-bold">{day.maxTemp}°</span>
                    <span className="text-zinc-600">/</span>
                    <span className="text-zinc-400">{day.minTemp}°</span>
                  </div>
                  <div className="text-[10px] text-zinc-500 mt-1">Precip: {day.precipitation}mm</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
