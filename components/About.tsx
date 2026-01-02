import React from 'react';
import { Scroll, Flame, Crown } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-zesty-void relative overflow-hidden border-t border-white/5">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto space-y-16">
          
          <div className="text-center">
            <h2 className="text-5xl md:text-7xl font-comic text-white mb-6 text-glow">
              THE <span className="text-mythical-gold">PROPHECY</span>
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-zesty-pink to-transparent mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-3xl border border-gray-800 relative overflow-hidden group hover:border-zesty-pink/50 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Flame size={100} className="text-zesty-pink" />
                </div>
                <h3 className="text-2xl font-comic text-white mb-4">USD1 SZN IS REAL</h3>
                <p className="text-gray-400 font-sans leading-relaxed">
                    They promised stability. They promised a peg. But the Zest could not be contained.
                    USD1 SZN is here for real. The Narwhal has ascended.
                    The "Stable Season" has evolved into the Super Zesty Era.
                </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-3xl border border-mythical-gold/30 relative overflow-hidden group shadow-[0_0_30px_rgba(255,215,0,0.05)] hover:shadow-[0_0_50px_rgba(255,215,0,0.1)] transition-shadow">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Crown size={100} className="text-mythical-gold" />
                </div>
                <h3 className="text-2xl font-comic text-mythical-gold mb-4">THE RISE OF $SZN</h3>
                <p className="text-gray-300 font-sans leading-relaxed">
                    From the depths of the Solana ocean, the Super Zesty Narwhal ascended. 
                    $SZN is not just a token; it is the <span className="text-white font-bold">Chaos Variable</span>. 
                    We don't peg. We moon. The myth is real.
                </p>
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur border border-white/10 p-8 rounded-2xl text-center">
              <Scroll className="w-12 h-12 text-zesty-cyan mx-auto mb-4" />
              <p className="text-xl md:text-3xl font-comic text-white">
                "HE WHO HOLDS THE NARWHAL HOLDS THE FUTURE."
              </p>
              <p className="text-sm text-gray-500 mt-4 tracking-widest uppercase">- Ancient Solana Scripts, 2026</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;