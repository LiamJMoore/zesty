import React from 'react';
import { PieChart, TrendingUp, Lock } from 'lucide-react';

const Tokenomics: React.FC = () => {
  return (
    <section id="tokenomics" className="py-24 bg-zesty-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#222_0%,#000_100%)]"></div>
      {/* Moving grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] animate-[pulse_4s_infinite]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-6xl md:text-8xl font-comic text-center text-white mb-20 drop-shadow-[4px_4px_0px_#FF00FF]">
          <span className="text-zesty-cyan">TOKEN</span>OMICS
        </h2>

        <div className="grid md:grid-cols-2 gap-16 items-center">
            
            {/* Left side: Stats */}
            <div className="space-y-8">
                <div className="bg-black/80 border-2 border-zesty-pink p-8 rounded-tr-3xl rounded-bl-3xl shadow-[0_0_20px_rgba(255,0,255,0.3)] hover:shadow-[0_0_40px_rgba(255,0,255,0.6)] transition-shadow group">
                    <div className="flex items-center gap-4 mb-2">
                        <TrendingUp className="text-zesty-pink w-10 h-10 group-hover:animate-bounce" />
                        <h3 className="text-3xl font-bold font-comic text-white">SUPPLY</h3>
                    </div>
                    <p className="text-4xl md:text-5xl font-mono text-zesty-cyan animate-pulse">1,000,000,000</p>
                    <p className="text-gray-400 text-sm mt-2 font-bold uppercase tracking-widest">1 Billion $SZN</p>
                </div>

                <div className="bg-black/80 border-2 border-zesty-yellow p-8 rounded-tl-3xl rounded-br-3xl shadow-[0_0_20px_rgba(250,255,0,0.3)] hover:shadow-[0_0_40px_rgba(250,255,0,0.6)] transition-shadow group ml-0 md:ml-8">
                    <div className="flex items-center gap-4 mb-2">
                        <PieChart className="text-zesty-yellow w-10 h-10 group-hover:rotate-180 transition-transform duration-500" />
                        <h3 className="text-3xl font-bold font-comic text-white">TAXES</h3>
                    </div>
                    <p className="text-4xl md:text-5xl font-mono text-white">0% / 0%</p>
                    <p className="text-gray-400 text-sm mt-2 font-bold uppercase tracking-widest">Pure Zest. No Tax.</p>
                </div>

                <div className="bg-black/80 border-2 border-zesty-cyan p-8 rounded-tr-3xl rounded-bl-3xl shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_40px_rgba(0,255,255,0.6)] transition-shadow group">
                    <div className="flex items-center gap-4 mb-2">
                        <Lock className="text-zesty-cyan w-10 h-10 group-hover:scale-125 transition-transform" />
                        <h3 className="text-3xl font-bold font-comic text-white">LIQUIDITY</h3>
                    </div>
                    <p className="text-4xl md:text-5xl font-mono text-zesty-pink">BURNED</p>
                    <p className="text-gray-400 text-sm mt-2 font-bold uppercase tracking-widest">Keys thrown in the ocean</p>
                </div>
            </div>

            {/* Right side: Visual */}
            <div className="relative flex items-center justify-center">
                <div className="w-80 h-80 md:w-96 md:h-96 rounded-full border-[12px] border-dashed border-gray-800 flex items-center justify-center relative animate-spin-slow">
                    <div className="absolute inset-0 border-t-[12px] border-zesty-pink rounded-full blur-sm"></div>
                    <div className="absolute inset-4 border-r-[12px] border-zesty-cyan rounded-full blur-sm"></div>
                    <div className="absolute inset-8 border-b-[12px] border-zesty-yellow rounded-full blur-sm"></div>
                </div>
                
                <div className="absolute text-center p-12 bg-black border-4 border-white rounded-full w-64 h-64 flex flex-col items-center justify-center z-10 shadow-[0_0_50px_rgba(255,0,255,0.5)] animate-float">
                    <span className="text-7xl filter drop-shadow-[0_0_10px_rgba(255,255,0,0.8)]">🍋</span>
                    <span className="font-comic text-3xl text-white mt-4 rotate-[-5deg] block text-zesty-cyan">100% ZEST</span>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;