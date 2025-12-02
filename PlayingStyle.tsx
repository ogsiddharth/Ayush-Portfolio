import React from 'react';
import { Target, Wind, Activity, Zap, Footprints } from 'lucide-react';

export const PlayingStyle: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900/30 border-t border-lime-900/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/hexellence.png')] opacity-5"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 lg:order-1">
                <div className="flex items-center gap-3 mb-6">
                    <span className="h-1 w-12 bg-lime-500"></span>
                    <span className="text-lime-500 font-mono tracking-widest uppercase text-sm">Scout Report</span>
                </div>
                <h2 className="text-5xl font-display font-bold mb-10 uppercase text-white italic">
                  The <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-lime-600">Playmaker</span>
                </h2>
                
                <div className="space-y-8">
                    <StyleCard 
                        icon={<Wind className="text-lime-500 w-6 h-6" />}
                        title="Agility & Pace"
                        desc="Exceptional burst of speed in tight spaces. Ayush's low center of gravity allows him to drift past defenders with ease."
                    />
                    <StyleCard 
                        icon={<Target className="text-lime-500 w-6 h-6" />}
                        title="Vision"
                        desc="The heartbeat of the attack. Known for threading through-balls that split defensive lines and finding runners in the box."
                    />
                    <StyleCard 
                        icon={<Footprints className="text-lime-500 w-6 h-6" />}
                        title="Right Foot Precision"
                        desc="Deadly accuracy from outside the area. His preferred right foot creates curling shots that goalkeepers struggle to read."
                    />
                     <StyleCard 
                        icon={<Zap className="text-lime-500 w-6 h-6" />}
                        title="Signature Move"
                        desc="The 'Ayush Turn' – a rapid 180-degree spin to escape pressure, followed by a driven pass to the wing."
                    />
                </div>
            </div>

            <div className="order-1 lg:order-2 relative h-[600px] w-full bg-black rounded-3xl overflow-hidden border border-lime-500/30 shadow-[0_0_30px_rgba(132,204,22,0.15)] group">
                 <img 
                    src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=2670&auto=format&fit=crop" 
                    alt="Ayush Rao Technical Skill" 
                    className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                 
                 {/* HUD Elements */}
                 <div className="absolute top-6 right-6 flex flex-col items-end gap-2">
                     <div className="bg-lime-500/20 backdrop-blur px-3 py-1 rounded border border-lime-500/50 text-lime-400 font-mono text-xs">
                         DRI: 94
                     </div>
                     <div className="bg-lime-500/20 backdrop-blur px-3 py-1 rounded border border-lime-500/50 text-lime-400 font-mono text-xs">
                         PAS: 89
                     </div>
                 </div>

                 <div className="absolute bottom-8 left-8 right-8">
                    <div className="glass-panel p-6 rounded-xl border-l-4 border-lime-500 transform transition-transform group-hover:translate-y-[-10px]">
                        <p className="text-white font-display font-bold text-2xl italic">"MAGICIAN"</p>
                        <p className="text-slate-400 text-sm mt-2">The creative spark that ignites the team's offense.</p>
                    </div>
                 </div>
            </div>

        </div>
      </div>
    </section>
  );
};

const StyleCard: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
    <div className="flex gap-6 group">
        <div className="mt-1 bg-slate-800 p-3 rounded-xl h-fit border border-slate-700 group-hover:border-lime-500 group-hover:text-lime-400 transition-colors shadow-lg">
            {icon}
        </div>
        <div>
            <h3 className="text-xl font-bold text-white mb-2 font-display uppercase tracking-wide group-hover:text-lime-400 transition-colors">{title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-slate-800 pl-4 group-hover:border-lime-500 transition-colors">{desc}</p>
        </div>
    </div>
);