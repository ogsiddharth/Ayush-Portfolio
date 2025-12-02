import React from 'react';
import { Instagram, Twitter, Youtube, Mail, Globe, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-lime-900/30 pt-20 pb-10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-64 bg-lime-600/5 blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
            <div className="mb-8 md:mb-0 text-center md:text-left">
                <h2 className="text-5xl font-display font-black text-white italic tracking-tighter mb-2">
                    AYUSH<span className="text-lime-500">7</span>
                </h2>
                <div className="flex items-center justify-center md:justify-start gap-2 text-slate-400 text-sm">
                    <MapPin size={14} className="text-lime-500" />
                    <span>Jaunpur, Uttar Pradesh / Mumbai</span>
                </div>
            </div>
            
            <div className="flex gap-6">
                <SocialLink icon={<Instagram size={24} />} href="#" label="Instagram" />
                <SocialLink icon={<Twitter size={24} />} href="#" label="Twitter" />
                <SocialLink icon={<Youtube size={24} />} href="#" label="YouTube" />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-900 pt-12 mb-12">
            <div className="bg-slate-900/50 backdrop-blur p-8 rounded-2xl border border-slate-800 hover:border-lime-500/50 transition-colors">
                <h3 className="text-white font-display font-bold mb-6 uppercase text-lg tracking-widest">Contact</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-4 text-slate-300 hover:text-lime-400 transition-colors cursor-pointer group">
                        <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-lime-500/20"><Mail size={20} /></div>
                        <span className="font-mono">management@ayushrao7.com</span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-300 hover:text-lime-400 transition-colors cursor-pointer group">
                         <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-lime-500/20"><Globe size={20} /></div>
                        <span className="font-mono">www.ayushrao7.com</span>
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-lime-600 to-lime-800 p-8 rounded-2xl flex flex-col justify-center items-center text-center shadow-[0_0_30px_rgba(132,204,22,0.3)]">
                <h3 className="text-black font-display font-black text-2xl mb-2 uppercase italic">Join the #AR7 Squad</h3>
                <p className="text-black/80 text-sm mb-6 font-bold max-w-xs">Exclusive training tips, matchday vlogs, and giveaways.</p>
                <div className="flex w-full max-w-sm gap-2">
                    <input type="email" placeholder="Your email" className="flex-1 bg-black/20 border-none rounded px-4 py-2 placeholder-black/50 text-black font-bold focus:ring-2 focus:ring-black" />
                    <button className="bg-black text-white px-6 py-2 rounded font-bold uppercase hover:bg-slate-900 transition-colors">Join</button>
                </div>
            </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-slate-600 text-xs border-t border-slate-900 pt-8 font-mono">
            <p>&copy; {new Date().getFullYear()} Ayush Rao Official. All Rights Reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-lime-500">Privacy</a>
                <a href="#" className="hover:text-lime-500">Terms</a>
                <a href="#" className="hover:text-lime-500">Media Kit</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink: React.FC<{ icon: React.ReactNode, href: string, label: string }> = ({ icon, href, label }) => (
    <a 
        href={href} 
        aria-label={label}
        className="w-14 h-14 bg-slate-900/80 flex items-center justify-center rounded-full text-slate-300 border border-slate-700 hover:border-lime-500 hover:bg-lime-500 hover:text-black hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(132,204,22,0.5)] transition-all duration-300"
    >
        {icon}
    </a>
);