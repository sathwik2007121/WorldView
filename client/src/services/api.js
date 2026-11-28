const API_BASE = '/api';

export const api = {
  async getStats() {
    const res = await fetch(`${API_BASE}/stats`);
    if (!res.ok) throw new Error('Stats fetch failed');
    return res.json();
  },

  async getEarthquakes(minMag = 2.5) {
    const res = await fetch(`${API_BASE}/earthquakes?minMag=${minMag}`);
    if (!res.ok) throw new Error('Earthquakes fetch failed');
    return res.json();
  },

  async getWeather(lat = 35.6762, lon = 139.6503, name = 'Tokyo, Japan') {
    const res = await fetch(`${API_BASE}/weather?lat=${lat}&lon=${lon}&name=${encodeURIComponent(name)}`);
    if (!res.ok) throw new Error('Weather fetch failed');
    return res.json();
  },

  async getCountries() {
    const res = await fetch(`${API_BASE}/countries`);
    if (!res.ok) throw new Error('Countries fetch failed');
    return res.json();
  },

  async getNews() {
    const res = await fetch(`${API_BASE}/news`);
    if (!res.ok) throw new Error('News fetch failed');
    return res.json();
  },

  async explainEvent(event) {
    const res = await fetch(`${API_BASE}/ai/explain-event`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event })
    });
    if (!res.ok) throw new Error('AI analysis request failed');
    return res.json();
  },

  async chatWithAnalyst(query, context = {}) {
    const res = await fetch(`${API_BASE}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, context })
    });
    if (!res.ok) throw new Error('AI analyst request failed');
    return res.json();
  },

  async search(query) {
    const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('Search failed');
    return res.json();
  }
};
