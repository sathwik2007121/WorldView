import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import LandingHero from './components/LandingHero';
import GlobeStudioView from './components/GlobeStudioView';
import InteractiveMapStudio from './components/InteractiveMapStudio';
import EarthquakeTracker from './components/EarthquakeTracker';
import WeatherIntelligence from './components/WeatherIntelligence';
import GlobalNews from './components/GlobalNews';
import CountryExplorer from './components/CountryExplorer';
import AnalyticsCenter from './components/AnalyticsCenter';
import AIAnalyst from './components/AIAnalyst';
import SettingsView from './components/SettingsView';
import GlobalSearchModal from './components/GlobalSearchModal';
import { api } from './services/api';

export default function App() {
  const [activeView, setActiveView] = useState('landing');
  const [globeMode, setGlobeMode] = useState('standard');
  const [stats, setStats] = useState(null);
  const [earthquakes, setEarthquakes] = useState([]);
  const [countries, setCountries] = useState([]);
  const [news, setNews] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Fetch initial data streams
  useEffect(() => {
    loadAllStreams();
    const interval = setInterval(loadAllStreams, 120000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcut: Cmd/Ctrl + K opens global search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const loadAllStreams = async () => {
    try {
      const [statsData, quakesData, countriesData, newsData] = await Promise.all([
        api.getStats().catch(() => null),
        api.getEarthquakes(2.5).catch(() => ({ earthquakes: [] })),
        api.getCountries().catch(() => ({ countries: [] })),
        api.getNews().catch(() => ({ news: [] }))
      ]);

      if (statsData) setStats(statsData);
      if (quakesData?.earthquakes) setEarthquakes(quakesData.earthquakes);
      if (countriesData?.countries) setCountries(countriesData.countries);
      if (newsData?.news) setNews(newsData.news);
    } catch (err) {
      console.warn('Data sync note:', err);
    }
  };

  const handleFlyTo = (coords) => {
    setSelectedLocation(coords);
    setActiveView('globe');
  };

  const handleSelectSearchResult = (result) => {
    if (result.latitude && result.longitude) {
      handleFlyTo({ latitude: result.latitude, longitude: result.longitude });
    }
  };

  return (
    <div className="min-h-screen bg-[#030813] text-emerald-50/90 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Top Navbar */}
      <Navbar
        stats={stats}
        activeView={activeView}
        setActiveView={setActiveView}
        globeMode={globeMode}
        setGlobeMode={setGlobeMode}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Screen Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Collapsible Sidebar */}
        {activeView !== 'landing' && (
          <Sidebar
            activeView={activeView}
            setActiveView={setActiveView}
            isCollapsed={isSidebarCollapsed}
            setIsCollapsed={setIsSidebarCollapsed}
          />
        )}

        {/* Dynamic Main Workspace Views */}
        <main className="flex-1 overflow-y-auto bg-[#030813] relative">
          {activeView === 'landing' && (
            <LandingHero
              stats={stats}
              earthquakes={earthquakes}
              news={news}
              onExploreEarth={() => setActiveView('globe')}
              onOpenMap={() => setActiveView('map')}
              onDiscoverEvents={() => setActiveView('earthquakes')}
              onSelectEvent={(data) => {
                if (data.data) {
                  handleFlyTo(data.data.coordinates || { latitude: data.data.latitude, longitude: data.data.longitude });
                }
              }}
            />
          )}

          {activeView === 'globe' && (
            <GlobeStudioView
              globeMode={globeMode}
              setGlobeMode={setGlobeMode}
              earthquakes={earthquakes}
              news={news}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              onOpenMap={() => setActiveView('map')}
            />
          )}

          {activeView === 'map' && (
            <InteractiveMapStudio
              earthquakes={earthquakes}
              news={news}
              onFlyToLocation={handleFlyTo}
            />
          )}

          {(activeView === 'overview' || activeView === 'events') && (
            <div className="space-y-6">
              <EarthquakeTracker
                earthquakes={earthquakes}
                onSelectEarthquake={(eq) => handleFlyTo({ latitude: eq.latitude, longitude: eq.longitude })}
              />
              <GlobalNews
                news={news}
                onFlyTo={handleFlyTo}
              />
            </div>
          )}

          {activeView === 'earthquakes' && (
            <EarthquakeTracker
              earthquakes={earthquakes}
              onSelectEarthquake={(eq) => handleFlyTo({ latitude: eq.latitude, longitude: eq.longitude })}
            />
          )}

          {activeView === 'weather' && (
            <WeatherIntelligence
              onFlyTo={handleFlyTo}
            />
          )}

          {activeView === 'news' && (
            <GlobalNews
              news={news}
              onFlyTo={handleFlyTo}
            />
          )}

          {activeView === 'countries' && (
            <CountryExplorer
              countries={countries}
              earthquakes={earthquakes}
              onFlyTo={handleFlyTo}
            />
          )}

          {activeView === 'analytics' && (
            <AnalyticsCenter
              stats={stats}
              earthquakes={earthquakes}
            />
          )}

          {activeView === 'ai' && (
            <AIAnalyst
              stats={stats}
            />
          )}

          {activeView === 'settings' && (
            <SettingsView />
          )}
        </main>
      </div>

      {/* Universal Search Modal (Cmd+K) */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />
    </div>
  );
}
