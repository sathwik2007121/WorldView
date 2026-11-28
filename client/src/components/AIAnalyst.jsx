import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  HelpCircle, 
  Radio, 
  Clock, 
  Compass,
  Cpu
} from 'lucide-react';
import { api } from '../services/api';

const SUGGESTED_PROMPTS = [
  "What is the current seismic risk along the Pacific Ring of Fire?",
  "Explain the significance of the latest clean energy surge in Europe.",
  "Why is the global atmospheric CO2 level at 424.8 ppm critical?",
  "Analyze current weather and hurricane conditions across the Atlantic."
];

export default function AIAnalyst({ stats }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Greetings Commander. I am **WORLDVIEW INTELLIGENCE**, your autonomous planetary analyst. I have real-time access to the USGS seismic sensor array, Open-Meteo numerical weather forecasts, and international telemetry streams.\n\nHow may I direct our surveillance capabilities today?`
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (queryText) => {
    const text = queryText || inputQuery;
    if (!text.trim() || loading) return;

    const userMsg = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setLoading(true);

    try {
      const data = await api.chatWithAnalyst(text, { stats });
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: data.reply || 'No analysis available for this prompt.' }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: 'Connection with orbital AI reasoning node was interrupted. Please retry.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-6 flex flex-col h-[calc(100vh-3.5rem)]">
      {/* Header */}
      <div className="pb-4 border-b border-[#00D9FF]/15 flex items-center justify-between shrink-0">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] text-xs font-mono mb-2 border border-[#00D9FF]/20">
            <Sparkles className="w-3.5 h-3.5" />
            Gemini 2.5 Planetary Intelligence
          </div>
          <h1 className="font-heading text-2xl font-bold text-white tracking-tight">
            AI Global Analyst Terminal
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5 font-mono">
            Natural language synthesis of geological, meteorological, and geopolitical data.
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>ANALYST ONLINE</span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 glass-panel rounded-2xl p-6 overflow-y-auto space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-lg bg-[#00D9FF]/20 border border-[#00D9FF]/40 text-[#00D9FF] flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`p-4 rounded-2xl max-w-2xl text-xs leading-relaxed font-sans ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-[#00D9FF] to-[#3867FF] text-zinc-950 font-semibold'
                  : 'bg-[#05070B]/90 border border-white/[0.08] text-zinc-200'
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.content}</div>
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3 text-xs font-mono text-[#00D9FF]">
            <div className="w-4 h-4 border-2 border-[#00D9FF] border-t-transparent rounded-full animate-spin" />
            <span>Consulting planetary telemetry & Gemini model...</span>
          </div>
        )}
      </div>

      {/* Suggested Prompts */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0">
        {SUGGESTED_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            className="px-3 py-1.5 rounded-lg bg-[#0B1018] hover:bg-[#111827] border border-white/[0.08] hover:border-[#00D9FF]/40 text-[11px] font-mono text-zinc-300 hover:text-white shrink-0 transition-all text-left"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-3 shrink-0"
      >
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Ask WORLDVIEW Analyst about earthquakes, climate, or regional stability..."
          className="flex-1 bg-[#0B1018] border border-white/[0.1] rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-[#00D9FF]"
        />

        <button
          type="submit"
          disabled={loading || !inputQuery.trim()}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#3867FF] text-zinc-950 font-heading font-bold text-xs uppercase tracking-wider disabled:opacity-50 transition-all flex items-center gap-2 shadow-lg shadow-[#00D9FF]/20"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">Inquire</span>
        </button>
      </form>
    </div>
  );
}
