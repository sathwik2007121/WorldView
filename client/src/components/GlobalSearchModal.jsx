import React, { useState, useEffect } from 'react';
import { 
  Search, 
  X, 
  MapPin, 
  Activity, 
  Newspaper, 
  ArrowRight,
  Compass
} from 'lucide-react';
import { api } from '../services/api';

export default function GlobalSearchModal({ isOpen, onClose, onSelectResult }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await api.search(query);
        setResults(data.results || []);
      } catch (err) {
        console.warn('Search failed:', err);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md">
      <div 
        className="w-full max-w-xl glass-panel p-4 rounded-2xl border-[#00D9FF]/40 shadow-2xl relative space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-3 py-2 bg-[#05070B] rounded-xl border border-[#00D9FF]/30">
          <Search className="w-4 h-4 text-[#00D9FF] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search countries, capitals, earthquakes, coordinates, or news..."
            className="w-full bg-transparent text-xs text-white placeholder-zinc-500 font-mono focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-zinc-500 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
          <button onClick={onClose} className="p-1 rounded bg-zinc-800 text-[10px] font-mono text-zinc-400">
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto space-y-2">
          {loading ? (
            <div className="p-6 text-center text-xs font-mono text-zinc-500">
              Scanning planetary index...
            </div>
          ) : results.length > 0 ? (
            results.map((res, idx) => (
              <div
                key={idx}
                onClick={() => {
                  onSelectResult(res);
                  onClose();
                }}
                className="p-3 rounded-xl bg-[#05070B]/70 hover:bg-[#111827] border border-white/[0.04] hover:border-[#00D9FF]/40 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-zinc-900 border border-white/[0.06] text-[#00D9FF]">
                    {res.type === 'Earthquake' ? (
                      <Activity className="w-4 h-4 text-amber-400" />
                    ) : res.type === 'News Event' ? (
                      <Newspaper className="w-4 h-4 text-[#00D9FF]" />
                    ) : (
                      <MapPin className="w-4 h-4 text-emerald-400" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white group-hover:text-[#00D9FF] transition-colors">
                      {res.title}
                    </div>
                    <div className="text-[10px] text-zinc-400 font-mono">
                      {res.subtitle}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-mono text-[#00D9FF] opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Fly to</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))
          ) : query.trim() ? (
            <div className="p-6 text-center text-xs font-mono text-zinc-500">
              No matching planetary coordinates found for "{query}".
            </div>
          ) : (
            <div className="p-6 text-center text-xs font-mono text-zinc-500 space-y-1">
              <div>Type to query nations (e.g. "Japan", "Brazil"),</div>
              <div>seismic epicenters (e.g. "California"), or global news events.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
