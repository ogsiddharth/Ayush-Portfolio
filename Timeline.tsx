import React from 'react';
import { CAREER_TIMELINE } from '../constants';
import { Trophy, ArrowRightLeft, Star } from 'lucide-react';

export const Timeline: React.FC = () => {
  return (
    <section className="py-20 bg-slate-950 text-white relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-display font-bold text-center mb-16 uppercase">
          Career Path <span className="text-lime-500">.</span>
        </h2>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-lime-500/20 via-lime-500 to-lime-500/20 transform md:-translate-x-1/2"></div>

          {CAREER_TIMELINE.map((event, index) => (
            <div key={index} className={`mb-12 flex flex-col md:flex-row items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Content Side */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                <div className={`glass-panel p-6 rounded-xl border-l-4 ${index % 2 === 0 ? 'md:border-l-0 md:border-r-4' : ''} border-lime-500 relative hover:neon-glow transition-shadow duration-300`}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display font-bold text-xl">{event.club}</h3>
                    <span className="text-lime-400 font-mono font-bold text-lg">{event.year}</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{event.description}</p>
                </div>
              </div>

              {/* Icon Marker */}
              <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-slate-900 border-2 border-lime-500 flex items-center justify-center z-10 shadow-[0_0_10px_rgba(132,204,22,0.6)]">
                {event.type === 'award' && <Trophy size={16} className="text-lime-400" />}
                {event.type === 'transfer' && <ArrowRightLeft size={16} className="text-white" />}
                {event.type === 'milestone' && <Star size={16} className="text-yellow-400" />}
              </div>
              
              {/* Empty Side for Spacing */}
              <div className="w-full md:w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};