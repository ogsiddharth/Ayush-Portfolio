import React, { useState, useRef, useEffect } from 'react';
import { askScoutAgent } from '../services/geminiService';
import { MessageSquare, Send, X, Shield, Cpu } from 'lucide-react';

export const ScoutAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse(null);
    const result = await askScoutAgent(query);
    setResponse(result);
    setLoading(false);
    setQuery('');
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-lime-500 hover:bg-lime-400 text-black p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center group"
        aria-label="Open Scout AI"
      >
        <MessageSquare className="w-6 h-6 group-hover:animate-bounce" />
        <span className="absolute right-full mr-3 bg-black text-lime-400 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity font-display border border-lime-500">
          Ask AI Scout
        </span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border-2 border-lime-500/50 rounded-xl overflow-hidden shadow-2xl relative flex flex-col max-h-[80vh]">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-4 border-b border-lime-500/30 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-lime-400 animate-pulse" />
                <h3 className="text-lime-400 font-display font-bold tracking-wider">AI SCOUT REPORT</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="p-6 overflow-y-auto flex-1 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
              {!response && !loading && (
                <div className="text-center text-slate-400 mt-4">
                  <Shield className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  <p className="text-sm">Accessing database...</p>
                  <p className="text-xs mt-2">Ask about stats, playing style, or career history.</p>
                </div>
              )}

              {loading && (
                <div className="flex items-center justify-center space-x-2 my-8">
                  <div className="w-2 h-2 bg-lime-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-lime-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-lime-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              )}

              {response && (
                <div className="bg-slate-800/80 border border-lime-500/20 p-4 rounded-lg text-sm leading-relaxed text-gray-200 shadow-inner">
                  <p className="font-display text-lime-400 text-xs mb-2 uppercase tracking-widest">Analysis Result</p>
                  {response}
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleAsk} className="p-4 bg-slate-900 border-t border-lime-500/30 flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex: What is Alex's best attribute?"
                className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 placeholder-slate-600"
              />
              <button 
                type="submit" 
                disabled={loading || !query.trim()}
                className="bg-lime-600 hover:bg-lime-500 disabled:bg-slate-700 text-white p-2 rounded-lg transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};