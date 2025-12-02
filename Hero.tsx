import React from 'react';
import { ChevronDown, Zap, MapPin } from 'lucide-react';
import { PLAYER_DATA } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden flex flex-col justify-center items-center text-center bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1628891890467-b79f2c8ba9dc?q=80&w=2670&auto=format&fit=crop" 
          alt="Ayush Rao Action Shot" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent mix-blend-multiply" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30" />
        
        {/* Stadium Lights Effect */}
        <div className="absolute -top-20 left-1/4 w-[500px] h-[500px] bg-lime-500/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute -top-20 right-1/4 w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center">
        
        <div className="mb-6 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-lime-500/50 bg-black/80 text-lime-400 font-display text-xs md:text-sm tracking-[0.2em] uppercase backdrop-blur-md shadow-[0_0_15px_rgba(132,204,22,0.3)]">
                <MapPin size={14} />
                Jaunpur, UP • {PLAYER_DATA.club}
            </span>
        </div>

        <h1 className="text-8xl md:text-[11rem] leading-[0.85] font-black italic tracking-tighter text-white drop-shadow-2xl mb-6 font-display transform -skew-x-6">
          {PLAYER_DATA.name.split(' ')[0].toUpperCase()}
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-lime-400 to-green-600 block md:inline md:ml-6 filter drop-shadow-[0_0_25px_rgba(132,204,22,0.4)]">
            {PLAYER_DATA.name.split(' ')[1].toUpperCase()}
          </span>
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-8 mt-6">
           <div className="relative group cursor-default">
             <div className="text-8xl md:text-9xl font-black font-display text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 opacity-90 italic transition-transform group-hover:scale-110 duration-300">
               #{PLAYER_DATA.number}
             </div>
             <Zap className="absolute -top-2 -right-4 text-lime-500 w-12 h-12 animate-bounce" fill="currentColor" />
           </div>
           
           <div className="h-20 w-1.5 bg-lime-600 hidden md:block transform skew-x-[-20deg]"></div>

           <div className="text-center md:text-left">
              <p className="text-2xl md:text-4xl font-bold text-white uppercase tracking-widest font-display shadow-black drop-shadow-lg">{PLAYER_DATA.position}</p>
              <div className="flex gap-4 justify-center md:justify-start mt-3 text-lime-300 font-mono text-sm md:text-base font-bold">
                <span>HT: {PLAYER_DATA.height}</span>
                <span className="text-slate-500">•</span>
                <span>WT: {PLAYER_DATA.weight}</span>
                <span className="text-slate-500">•</span>
                <span>{PLAYER_DATA.foot.toUpperCase()} FOOT</span>
              </div>
           </div>
        </div>

        <button className="mt-16 group relative px-10 py-5 bg-lime-500 text-black font-black uppercase tracking-widest overflow-hidden skew-x-[-10deg] hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(132,204,22,0.4)] hover:shadow-[0_0_40px_rgba(132,204,22,0.8)]">
          <span className="relative z-10 inline-block skew-x-[10deg] flex items-center gap-2">
            View Highlights <span className="bg-black text-lime-500 px-1 rounded text-[10px] ml-1">LATEST</span>
          </span>
          <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-200 ease-out" />
        </button>
      </div>

      <div className="absolute bottom-10 animate-bounce text-lime-500/50">
        <ChevronDown size={40} />
      </div>
    </section>
  );
};