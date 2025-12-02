import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { RADAR_DATA, PLAYER_DATA } from '../constants';

export const StatsSection: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-green-950 relative turf-pattern border-t border-green-900" id="stats">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          {/* Key Metrics Grid */}
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-6">
             <div className="col-span-2 mb-10">
                <h2 className="text-5xl font-display font-bold text-white mb-4 uppercase italic">
                    Season <span className="text-lime-500">Stats</span>
                </h2>
                <div className="h-1.5 w-24 bg-lime-500 rounded-full"></div>
             </div>
             
             <StatBox label="Matches" value={PLAYER_DATA.stats.matches} />
             <StatBox label="Goals" value={PLAYER_DATA.stats.goals} highlight />
             <StatBox label="Assists" value={PLAYER_DATA.stats.assists} />
             <StatBox label="Passing" value={`${PLAYER_DATA.stats.passAccuracy}%`} />
          </div>

          {/* Radar Chart */}
          <div className="w-full md:w-1/2 h-[500px] glass-panel rounded-3xl p-8 relative shadow-2xl border border-lime-500/20">
            <div className="absolute top-6 right-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                <span className="text-xs font-mono text-lime-500 font-bold tracking-wider">LIVE FEED</span>
            </div>
            
            <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-lime-500/10 rounded-full blur-2xl"></div>

            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={RADAR_DATA}>
                <PolarGrid stroke="#1e293b" />
                <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fill: '#a3e635', fontSize: 13, fontWeight: 'bold', fontFamily: 'Chakra Petch' }} 
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Ayush"
                  dataKey="A"
                  stroke="#84cc16"
                  strokeWidth={4}
                  fill="#84cc16"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

const StatBox: React.FC<{ label: string; value: string | number; highlight?: boolean }> = ({ label, value, highlight }) => (
  <div className={`p-8 rounded-2xl border backdrop-blur-sm ${highlight ? 'bg-lime-900/20 border-lime-500/50 shadow-[0_0_15px_rgba(132,204,22,0.2)]' : 'bg-slate-900/50 border-slate-800'} hover:transform hover:-translate-y-2 transition-all duration-300 group`}>
    <p className="text-slate-400 text-xs uppercase tracking-[0.2em] font-bold mb-4 group-hover:text-lime-400 transition-colors">{label}</p>
    <p className={`text-5xl font-display font-black italic ${highlight ? 'text-lime-400' : 'text-white'}`}>{value}</p>
  </div>
);