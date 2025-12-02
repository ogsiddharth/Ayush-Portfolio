import React from 'react';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { Timeline } from './components/Timeline';
import { PlayingStyle } from './components/PlayingStyle';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { ScoutAI } from './components/ScoutAI';

function App() {
  return (
    <main className="bg-slate-950 min-h-screen selection:bg-lime-500 selection:text-black overflow-x-hidden">
      <Hero />
      <StatsSection />
      
      {/* Visual Break / Divider */}
      <div className="h-24 bg-gradient-to-b from-slate-900 to-slate-950 flex items-center justify-center overflow-hidden">
        <div className="w-full h-[1px] bg-slate-800"></div>
        <div className="absolute font-display font-bold text-[120px] text-white opacity-[0.03] select-none whitespace-nowrap">
          FOOTBALL IS LIFE FOOTBALL IS LIFE
        </div>
      </div>

      <Timeline />
      
      {/* Highlight Reel Placeholder Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
           <div className="flex justify-between items-end mb-8">
             <h2 className="text-4xl font-display font-bold text-white uppercase">Highlights</h2>
             <a href="#" className="text-lime-500 font-mono text-sm hover:underline hover:text-white transition-colors">View All Media -&gt;</a>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {[1, 2, 3].map((i) => (
               <div key={i} className="group relative aspect-video bg-slate-900 rounded-lg overflow-hidden border border-slate-800 cursor-pointer">
                 <img src={`https://picsum.photos/600/400?random=${i + 10}`} alt="Video Thumbnail" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-60 group-hover:opacity-100" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-lime-500/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                       <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[16px] border-l-black border-b-8 border-b-transparent ml-1"></div>
                    </div>
                 </div>
                 <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
                    <p className="text-white font-bold font-display">Season 2024 - Goal of the Month</p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      <PlayingStyle />
      <Testimonials />
      <Footer />
      
      {/* AI Assistant - Floating Widget */}
      <ScoutAI />
    </main>
  );
}

export default App;