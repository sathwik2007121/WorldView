import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { 
  Layers, 
  MapPin, 
  Activity, 
  Compass, 
  Maximize2, 
  Sun, 
  CloudSun, 
  Radio,
  Eye,
  Crosshair
} from 'lucide-react';
import { api } from '../services/api';

const MAP_LAYERS = {
  satellite: {
    name: 'Satellite Topo (Esri)',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    maxZoom: 19
  },
  osm: {
    name: 'Geopolitical Atlas (OSM)',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
  },
  topo: {
    name: 'Topographic Relief (OpenTopo)',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: 'Kartendaten: &copy; OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: &copy; OpenTopoMap (CC-BY-SA)',
    maxZoom: 17
  },
  dark: {
    name: 'Midnight Marine (CartoDB)',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; CartoDB &copy; OpenStreetMap contributors',
    maxZoom: 19
  },
  light: {
    name: 'CartoDB Positron Atlas',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; CartoDB &copy; OpenStreetMap contributors',
    maxZoom: 19
  }
};

export default function InteractiveMapStudio({ earthquakes = [], news = [], onFlyToLocation }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const activeTileLayerRef = useRef(null);
  const markersLayerRef = useRef(null);

  const [activeLayerKey, setActiveLayerKey] = useState('satellite');
  const [showQuakes, setShowQuakes] = useState(true);
  const [showNews, setShowNews] = useState(true);
  const [clickedCoord, setClickedCoord] = useState(null);
  const [coordWeather, setCoordWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Create Map instance centered globally
    const map = L.map(mapContainerRef.current, {
      center: [20, 0],
      zoom: 3,
      zoomControl: false,
      worldCopyJump: true
    });
    mapInstanceRef.current = map;

    // Add Zoom Control at top right
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Initial Base Tile Layer
    const baseLayer = L.tileLayer(MAP_LAYERS.satellite.url, {
      attribution: MAP_LAYERS.satellite.attribution,
      maxZoom: MAP_LAYERS.satellite.maxZoom
    }).addTo(map);
    activeTileLayerRef.current = baseLayer;

    // Markers Layer Group
    const markersGroup = L.layerGroup().addTo(map);
    markersLayerRef.current = markersGroup;

    // Click handler to inspect coordinates & weather
    map.on('click', async (e) => {
      const { lat, lng } = e.latlng;
      setClickedCoord({ lat, lng });
      setLoadingWeather(true);
      try {
        const w = await api.getWeather(lat, lng, `Coord ${lat.toFixed(2)}°, ${lng.toFixed(2)}°`);
        setCoordWeather(w);
      } catch (err) {
        setCoordWeather(null);
      } finally {
        setLoadingWeather(false);
      }
    });

    return () => {
      map.remove();
    };
  }, []);

  // Update Tile Layer on Change
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;
    const cfg = MAP_LAYERS[activeLayerKey] || MAP_LAYERS.satellite;

    if (activeTileLayerRef.current) {
      map.removeLayer(activeTileLayerRef.current);
    }

    const newLayer = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom
    }).addTo(map);
    activeTileLayerRef.current = newLayer;
  }, [activeLayerKey]);

  // Update Markers Layer for Earthquakes and News
  useEffect(() => {
    if (!markersLayerRef.current || !mapInstanceRef.current) return;
    const group = markersLayerRef.current;
    group.clearLayers();

    // 1. Earthquakes Layer
    if (showQuakes) {
      earthquakes.slice(0, 100).forEach((eq) => {
        const color = eq.magnitude >= 6.0 ? '#ef4444' : eq.magnitude >= 4.5 ? '#f59e0b' : '#10b981';
        const marker = L.circleMarker([eq.latitude, eq.longitude], {
          radius: Math.max(5, eq.magnitude * 2.5),
          fillColor: color,
          color: '#ffffff',
          weight: 1.5,
          opacity: 0.9,
          fillOpacity: 0.75
        });

        marker.bindPopup(`
          <div style="font-family: 'Plus Jakarta Sans', sans-serif; padding: 4px;">
            <div style="font-size: 11px; font-weight: 700; color: ${color}; text-transform: uppercase;">
              M ${eq.magnitude.toFixed(1)} ${eq.severity} Earthquake
            </div>
            <div style="font-size: 13px; font-weight: 600; margin-top: 4px; color: #fff;">
              ${eq.place}
            </div>
            <div style="font-size: 11px; color: #94a3b8; margin-top: 6px; font-family: monospace;">
              Depth: <b>${eq.depthKm} km</b><br/>
              Time: ${new Date(eq.time).toUTCString()}<br/>
              Coords: ${eq.latitude.toFixed(2)}°, ${eq.longitude.toFixed(2)}°
            </div>
          </div>
        `);
        group.addLayer(marker);
      });
    }

    // 2. Global News Layer
    if (showNews) {
      news.forEach((item) => {
        if (!item.coordinates) return;
        const newsMarker = L.circleMarker([item.coordinates.latitude, item.coordinates.longitude], {
          radius: 7,
          fillColor: '#0ea5e9',
          color: '#ffffff',
          weight: 1.5,
          fillOpacity: 0.85
        });

        newsMarker.bindPopup(`
          <div style="font-family: 'Plus Jakarta Sans', sans-serif; padding: 4px;">
            <div style="font-size: 10px; font-weight: 700; color: #0ea5e9; text-transform: uppercase;">
              ${item.category} • ${item.country}
            </div>
            <div style="font-size: 12px; font-weight: 600; margin-top: 4px; color: #fff;">
              ${item.title}
            </div>
            <div style="font-size: 11px; color: #cbd5e1; margin-top: 4px;">
              ${item.summary}
            </div>
          </div>
        `);
        group.addLayer(newsMarker);
      });
    }
  }, [earthquakes, news, showQuakes, showNews]);

  return (
    <div className="relative w-full h-[calc(100vh-3.5rem)] flex flex-col bg-[#030813] overflow-hidden">
      {/* Top Map Studio Control Toolbar */}
      <div className="h-14 border-b border-emerald-500/20 bg-[#071526]/90 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-xl bg-emerald-500/15 text-emerald-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-heading text-xs font-bold text-white tracking-wide flex items-center gap-2">
              <span>Interactive Planetary Map Studio</span>
              <span className="text-[10px] px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono">
                5 Map Engines
              </span>
            </h2>
          </div>
        </div>

        {/* Layer Selector & Overlays */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-[#030813] p-1 rounded-xl border border-white/[0.08] text-xs font-mono">
            {Object.entries(MAP_LAYERS).map(([key, cfg]) => (
              <button
                key={key}
                onClick={() => setActiveLayerKey(key)}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  activeLayerKey === key
                    ? 'bg-emerald-500 text-zinc-950 font-bold shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cfg.name.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Toggle Layers */}
          <div className="hidden md:flex items-center gap-2 text-xs font-mono">
            <button
              onClick={() => setShowQuakes(!showQuakes)}
              className={`px-2.5 py-1 rounded-lg border transition-all ${
                showQuakes
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                  : 'bg-zinc-900 text-zinc-500 border-transparent'
              }`}
            >
              USGS Quakes ({earthquakes.length})
            </button>
            <button
              onClick={() => setShowNews(!showNews)}
              className={`px-2.5 py-1 rounded-lg border transition-all ${
                showNews
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 font-bold'
                  : 'bg-zinc-900 text-zinc-500 border-transparent'
              }`}
            >
              News Hotspots ({news.length})
            </button>
          </div>
        </div>
      </div>

      {/* Main Leaflet Map Canvas */}
      <div className="flex-1 relative w-full h-full">
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* Floating Coordinates & Telemetry Card */}
        {clickedCoord && (
          <div className="absolute bottom-6 left-6 z-10 organic-panel p-4 rounded-2xl border-emerald-500/30 shadow-2xl max-w-sm font-mono text-xs space-y-2">
            <div className="flex items-center justify-between text-emerald-400 font-bold">
              <span className="flex items-center gap-1.5">
                <Crosshair className="w-4 h-4" />
                COORDINATE TELEMETRY
              </span>
              <button
                onClick={() => setClickedCoord(null)}
                className="text-zinc-400 hover:text-white text-[11px]"
              >
                ✕
              </button>
            </div>

            <div className="text-sm font-bold text-white">
              {clickedCoord.lat.toFixed(4)}°N, {clickedCoord.lng.toFixed(4)}°E
            </div>

            {loadingWeather ? (
              <div className="text-[11px] text-zinc-400">Querying Open-Meteo weather...</div>
            ) : coordWeather ? (
              <div className="pt-2 border-t border-white/[0.08] space-y-1 text-[11px] text-zinc-300">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Surface Temp:</span>
                  <span className="text-emerald-400 font-bold">{coordWeather.current?.temperatureC?.toFixed(1)}°C</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Condition:</span>
                  <span>{coordWeather.current?.condition}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Wind:</span>
                  <span>{coordWeather.current?.windSpeedKmH} km/h</span>
                </div>
              </div>
            ) : null}
          </div>
        )}

        {/* Map Usage Tip */}
        <div className="absolute bottom-6 right-6 z-10 organic-panel px-3.5 py-1.5 rounded-xl text-[10px] font-mono text-emerald-300/80 pointer-events-none hidden sm:block">
          Click any spot on Earth to inspect latitude, longitude, and live weather conditions.
        </div>
      </div>
    </div>
  );
}
