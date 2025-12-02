import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] bg-slate-950">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-mono text-lime-500 mb-12 uppercase tracking-widest">// What they say</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-slate-900 p-8 rounded-tr-3xl rounded-bl-3xl border border-slate-800 relative hover:border-lime-500 transition-colors duration-300">
              <Quote className="absolute top-6 left-6 text-lime-500 opacity-20 w-10 h-10" />
              <p className="relative z-10 text-slate-300 italic mb-6 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3 border-t border-slate-800 pt-4">
                <div className="w-10 h-10 bg-slate-700 rounded-full overflow-hidden">
                    <img src={`https://picsum.photos/100/100?random=${i}`} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                    <p className="text-white font-bold text-sm">{t.author}</p>
                    <p className="text-lime-500 text-xs uppercase font-bold">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};