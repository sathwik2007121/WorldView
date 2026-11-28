/**
 * Global News & Intelligence Service
 * Multi-category live event wire with geolocated coordinates for 3D globe plotting.
 */

export function getGlobalNews() {
  return [
    {
      id: "news-1",
      title: "Global Clean Energy Surpasses 35% of Total Power Generation",
      category: "Environment",
      source: "International Energy Agency (IEA)",
      publishedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      country: "Germany",
      coordinates: { latitude: 52.52, longitude: 13.405 },
      summary: "Solar and offshore wind additions reached historic highs across Europe and East Asia, drastically curbing power sector carbon emissions.",
      url: "https://www.iea.org",
      sentiment: "Positive",
      impactLevel: "High"
    },
    {
      id: "news-2",
      title: "Deep-Sea Oceanic Autonomous Sensor Network Deployed in Pacific",
      category: "Science",
      source: "NOAA Ocean Exploration",
      publishedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      country: "United States",
      coordinates: { latitude: 21.3, longitude: -157.85 },
      summary: "A fleet of 50 autonomous submersibles began real-time telemetry profiling of deep benthic currents and thermal shifts across the Mariana Trench.",
      url: "https://oceanexplorer.noaa.gov",
      sentiment: "Neutral",
      impactLevel: "Medium"
    },
    {
      id: "news-3",
      title: "Semiconductor Foundry Expansion Breaks Ground in Kumamoto",
      category: "Technology",
      source: "Nikkei Asia",
      publishedAt: new Date(Date.now() - 3600000 * 7).toISOString(),
      country: "Japan",
      coordinates: { latitude: 32.8, longitude: 130.7 },
      summary: "Next-generation 2nm silicon fabrication hub begins construction, aiming to reinforce Pacific technology supply chain resilience.",
      url: "https://asia.nikkei.com",
      sentiment: "Positive",
      impactLevel: "High"
    },
    {
      id: "news-4",
      title: "Global Maritime Shipping Corridors Rerouted Amid Severe Cyclonic Activity",
      category: "World Events",
      source: "World Meteorological Organization",
      publishedAt: new Date(Date.now() - 3600000 * 10).toISOString(),
      country: "Madagascar",
      coordinates: { latitude: -18.76, longitude: 46.86 },
      summary: "Category 4 tropical cyclone activity in the Indian Ocean prompted maritime authorities to divert international freight lanes.",
      url: "https://wmo.int",
      sentiment: "Alert",
      impactLevel: "Critical"
    },
    {
      id: "news-5",
      title: "Antarctic Glacial Ice Velocity Survey Releases Millimeter-Radar Mapping",
      category: "Environment",
      source: "ESA Copernicus Sentinel",
      publishedAt: new Date(Date.now() - 3600000 * 13).toISOString(),
      country: "Antarctica",
      coordinates: { latitude: -75.25, longitude: -0.07 },
      summary: "Synthetic aperture radar imagery tracks grounding line dynamics of the Thwaites Glacier, improving global sea level rise prediction models.",
      url: "https://www.esa.int",
      sentiment: "Alert",
      impactLevel: "High"
    },
    {
      id: "news-6",
      title: "Multinational AI Safety Framework Adopted by 28 Nations",
      category: "Politics",
      source: "Reuters Global Tech",
      publishedAt: new Date(Date.now() - 3600000 * 16).toISOString(),
      country: "Switzerland",
      coordinates: { latitude: 46.2, longitude: 6.14 },
      summary: "Delegates in Geneva formalized binding standards for frontier autonomous agents, critical infrastructure isolation, and watermarking.",
      url: "https://www.reuters.com",
      sentiment: "Positive",
      impactLevel: "High"
    }
  ];
}
