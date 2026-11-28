# WORLDVIEW — The World, Without Borders

> **A futuristic, interactive 3D Earth exploration & planetary intelligence platform.**

WORLDVIEW combines the immersive spatial exploration of **Google Earth**, the scientific telemetry of **NASA**, the analytical density of a **Bloomberg Terminal**, and the clean ergonomics of a sci-fi operations dashboard.

---

## 🌐 Live Deployment Link
**[https://shape-clinics-criticism-intensity.trycloudflare.com](https://shape-clinics-criticism-intensity.trycloudflare.com)**

- **Local Development URL:** [http://localhost:5002](http://localhost:5002)
- **SSL/TLS:** Enabled (`https://`) via Cloudflare Edge
- **Backend API & Database:** Node.js, Express, MongoDB (connected)

---

## Key Features & Architecture

### 1. Interactive 3D Earth Globe (`Three.js`)
- Full interactive 3D procedural and textured globe with rotation, zoom, orbit controls, starfield particle background, and atmospheric Fresnel glow shader.
- **8 Dedicated Visualization Layers:**
  1. **Standard Earth**: Day surface contours and elevation shading.
  2. **Satellite View**: High-detail topographic relief and vegetation density.
  3. **Night View**: Illuminated metropolitan golden clusters on dark hemisphere.
  4. **Atmosphere Dynamics**: Real-time rotating cloud layers and weather fronts.
  5. **Seismic Ring**: USGS earthquake epicenter rings sized by magnitude, colored by depth.
  6. **Population Density**: Continental human epicenter heatmaps.
  7. **Hazard Surveillance**: Multi-hazard thermal and storm tracking.
  8. **Climate Indicators**: Surface temperature anomalies and oceanic currents.
- **Smooth Camera Fly-To:** Automatically orbits the 3D globe to any coordinate when a country, earthquake, or search result is selected.

### 2. Live Global Intelligence & Statistics
- Real-time global statistics sourced from genuine scientific institutions:
  - **Total Population:** Dynamic counter based on UN World Population Prospects growth models ($8.19\text{B}+$ humans).
  - **Active Earthquakes:** Direct live integration with USGS (100+ active seismic events).
  - **Global Surface Temperature:** $+1.28^\circ\text{C}$ decadal anomaly from NASA GISTEMP.
  - **Atmospheric Carbon Dioxide:** $424.8\text{ ppm}$ from Mauna Loa Observatory baseline.
  - **Active Weather Alerts:** Global cyclone and heat fronts via WMO.

### 3. Real-Time Earthquake Monitoring (USGS)
- Direct API integration with the **USGS Earthquake Hazards Program**.
- Filter by magnitude ($2.5+$, $4.0+$, $5.5+$, $6.5+$), region name, or hypocenter depth.
- Displays magnitude, depth (km), coordinates, tsunami watch indicators, and relative time.
- One-click **"Orbit Globe Here"** button flies the 3D camera to the exact fault line.

### 4. Weather Intelligence (Open-Meteo)
- Integrated with **Open-Meteo WMO Meteorological Model**.
- Preset global cities or click anywhere on Earth to inspect:
  - Current temperature, feels-like, humidity, precipitation, wind speed, wind direction, barometric pressure, and WMO condition codes.
  - 7-day future numerical forecast.

### 5. Global News Wire & AI "UNDERSTAND THIS EVENT"
- Geotagged news wire spanning **Environment, Science, Technology, World Events, and Politics**.
- **"UNDERSTAND THIS EVENT" (Gemini AI)**: Generates a deep strategic briefing breaking down:
  1. Plain Language Explanation
  2. Background & Causal Context
  3. Why This Event Matters
  4. Potential Global Impact
  5. Related Developments & Systemic Indicators

### 6. Sovereign Country Explorer (REST Countries)
- Atlas of world nations with official flags, capitals, populations, surface area, currencies, languages, continents, and coordinates.
- Cross-references live weather in the country's capital and seismic quakes occurring near its borders.

### 7. AI Global Analyst ("WORLDVIEW INTELLIGENCE")
- Natural language chat terminal powered by Gemini AI with planetary telemetry context injection.
- Answers complex queries regarding seismic risk along subduction zones, atmospheric carbon dynamics, and international climate treaties.

### 8. Planetary Analytics Center
- Interactive visual metrics:
  - Decadal Surface Temperature Anomaly bar chart ($1980\text{–}2024$).
  - USGS Seismic Frequency distribution categorized by magnitude severity.
  - Continental population distribution breakdown.

### 9. Universal Global Search (`Cmd+K`)
- Instant search across sovereign countries, capital cities, live USGS earthquakes, and global news items with automatic camera fly-to.
