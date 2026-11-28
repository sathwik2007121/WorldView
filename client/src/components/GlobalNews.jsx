import React, { useState } from 'react';
import { 
  Newspaper, 
  Sparkles, 
  ExternalLink, 
  Compass, 
  Tag, 
  Clock, 
  MapPin, 
  X,
  AlertCircle,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';
import { api } from '../services/api';

export default function GlobalNews({ news = [], onFlyTo }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticleForAI, setActiveArticleForAI] = useState(null);
  const [aiExplanation, setAiExplanation] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  const categories = ['All', 'Environment', 'Science', 'Technology', 'World Events', 'Politics'];

  const filtered = selectedCategory === 'All' 
    ? news 
    : news.filter(n => n.category.toLowerCase() === selectedCategory.toLowerCase());

  const handleUnderstandWithAI = async (article, e) => {
    e.stopPropagation();
    setActiveArticleForAI(article);
    setLoadingAI(true);
    setAiExplanation(null);
    try {
      const res = await api.explainEvent(article);
      setAiExplanation(res.explanation);
    } catch (err) {
      alert('AI Explanation service encountered an error.');
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#00D9FF]/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] text-xs font-mono mb-2 border border-[#00D9FF]/20">
            <Newspaper className="w-3.5 h-3.5" />
            Global News Wire
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Geopolitical & Scientific Intelligence
          </h1>
          <p className="text-xs text-zinc-400 mt-1 font-mono">
            Verified global reporting paired with AI-powered causal explanation and impact analysis.
          </p>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
              selectedCategory === cat
                ? 'bg-[#00D9FF] text-zinc-950 font-bold shadow-md shadow-[#00D9FF]/20'
                : 'glass-panel text-zinc-400 hover:text-white hover:border-[#00D9FF]/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="glass-panel p-6 rounded-2xl border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3 text-[11px] font-mono">
                <span className="px-2 py-0.5 rounded bg-zinc-800 text-[#00D9FF] font-semibold">
                  {item.category}
                </span>
                <span className="text-zinc-500">
                  {new Date(item.publishedAt).toLocaleDateString()}
                </span>
              </div>

              <h3 className="text-base font-semibold text-white group-hover:text-[#00D9FF] transition-colors leading-snug">
                {item.title}
              </h3>

              <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-sans">
                {item.summary}
              </p>

              <div className="mt-4 flex items-center justify-between text-xs font-mono text-zinc-500">
                <span className="flex items-center gap-1 text-zinc-400">
                  <MapPin className="w-3 h-3 text-[#00D9FF]" />
                  {item.country}
                </span>
                <span>{item.source}</span>
              </div>
            </div>

            {/* Actions: Orbit to coordinates + UNDERSTAND THIS EVENT */}
            <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
              <button
                onClick={() => onFlyTo && onFlyTo(item.coordinates)}
                className="text-xs font-mono text-zinc-400 hover:text-[#00D9FF] flex items-center gap-1 transition-colors"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Locate</span>
              </button>

              <button
                onClick={(e) => handleUnderstandWithAI(item, e)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#00D9FF] to-[#3867FF] text-zinc-950 font-heading font-bold text-xs uppercase tracking-wider shadow-sm shadow-[#00D9FF]/20 hover:opacity-90 transition-all"
              >
                <Sparkles className="w-3 h-3 text-zinc-950" />
                <span>Understand Event</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* AI "UNDERSTAND THIS EVENT" Modal Panel */}
      {activeArticleForAI && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div 
            className="w-full max-w-2xl glass-panel p-6 sm:p-8 rounded-2xl border-[#00D9FF]/40 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveArticleForAI(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] text-xs font-mono mb-2 border border-[#00D9FF]/30">
                <BrainCircuit className="w-3.5 h-3.5" />
                Gemini Planetary Intelligence Analysis
              </div>
              <h2 className="font-heading text-xl font-bold text-white leading-snug">
                {activeArticleForAI.title}
              </h2>
              <div className="text-xs font-mono text-zinc-400 mt-1">
                Location: {activeArticleForAI.country} • Source: {activeArticleForAI.source}
              </div>
            </div>

            {loadingAI ? (
              <div className="py-12 text-center text-xs font-mono text-zinc-400 space-y-3">
                <div className="w-8 h-8 rounded-full border-2 border-[#00D9FF] border-t-transparent animate-spin mx-auto" />
                <div>Synthesizing geopolitical & geological context via Gemini AI...</div>
              </div>
            ) : aiExplanation ? (
              <div className="space-y-4 text-xs font-sans">
                {/* 1. Plain Explanation */}
                <div className="p-4 rounded-xl bg-[#05070B] border border-white/[0.08]">
                  <h4 className="font-mono text-[11px] uppercase text-[#00D9FF] font-bold mb-1">
                    1. Plain Language Explanation
                  </h4>
                  <p className="text-zinc-200 leading-relaxed">
                    {aiExplanation.simpleExplanation}
                  </p>
                </div>

                {/* 2. Background Context */}
                <div className="p-4 rounded-xl bg-[#05070B] border border-white/[0.08]">
                  <h4 className="font-mono text-[11px] uppercase text-sky-400 font-bold mb-1">
                    2. Background & Causal Context
                  </h4>
                  <p className="text-zinc-300 leading-relaxed">
                    {aiExplanation.backgroundContext}
                  </p>
                </div>

                {/* 3. Why It Matters */}
                <div className="p-4 rounded-xl bg-[#05070B] border border-white/[0.08]">
                  <h4 className="font-mono text-[11px] uppercase text-amber-400 font-bold mb-1">
                    3. Why This Event Matters
                  </h4>
                  <p className="text-zinc-300 leading-relaxed">
                    {aiExplanation.whyItMatters}
                  </p>
                </div>

                {/* 4. Potential Global Impact */}
                <div className="p-4 rounded-xl bg-[#05070B] border border-white/[0.08]">
                  <h4 className="font-mono text-[11px] uppercase text-rose-400 font-bold mb-1">
                    4. Potential Global Impact
                  </h4>
                  <p className="text-zinc-300 leading-relaxed">
                    {aiExplanation.potentialGlobalImpact}
                  </p>
                </div>

                {/* 5. Related Developments */}
                {aiExplanation.relatedDevelopments?.length > 0 && (
                  <div className="p-4 rounded-xl bg-[#05070B] border border-white/[0.08]">
                    <h4 className="font-mono text-[11px] uppercase text-emerald-400 font-bold mb-2">
                      5. Related Developments & Indicators
                    </h4>
                    <ul className="space-y-1.5 text-zinc-300 font-mono text-[11px]">
                      {aiExplanation.relatedDevelopments.map((dev, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="text-[#00D9FF]">•</span>
                          <span>{dev}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
