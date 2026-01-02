import React, { useState, useEffect } from 'react';
import { Copy, Check, Zap, TrendingUp, Star, Crown } from 'lucide-react';
import { CA, DEXSCREENER_URL, BUY_URL, IMAGE_URL, TWITTER_URL } from '../constants';

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [marketCap, setMarketCap] = useState<string>("CALCULATING...");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dexRes = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${CA}`);
        const dexData = await dexRes.json();
        
        if (dexData.pairs && dexData.pairs.length > 0) {
          const mainPair = dexData.pairs[0];
          if (mainPair.fdv > 1000000) {
             setMarketCap(`$${(mainPair.fdv / 1000000).toFixed(2)}M`);
          } else {
             setMarketCap(`$${(mainPair.fdv / 1000).toFixed(1)}K`);
          }
        }
      } catch (e) {
        setMarketCap("LEGENDARY");
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-zesty-void">
      
      {/* Background Mythic Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.1)_0%,transparent_70%)]"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 animate-pulse"></div>
          {/* Rotating Halo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full animate-spin-slow"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-mythical-gold/10 rounded-full animate-spin-reverse dashed"></div>
      </div>

      <div className="container mx-auto px-4 z-10 flex flex-col items-center">
        
        {/* The Title Altar */}
        <div className="text-center space-y-6 mb-12 relative">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-mythical-gold/30 bg-black/50 backdrop-blur-md hover:bg-black/70 transition-colors cursor-default">
                <Crown className="w-4 h-4 text-mythical-gold animate-pulse" />
                <span className="text-mythical-gold text-xs font-bold tracking-[0.2em] uppercase">The Prophecy Is Real</span>
                <Crown className="w-4 h-4 text-mythical-gold animate-pulse" />
            </div>

            <h1 className="text-7xl md:text-9xl font-comic text-white leading-none relative">
                <span className="absolute -inset-2 blur-3xl bg-zesty-pink/20 rounded-full"></span>
                <span className="relative z-10 drop-shadow-[0_0_25px_rgba(0,255,255,0.5)]">SUPER ZESTY</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-mythical-gold via-zesty-yellow to-mythical-gold bg-[length:200%_auto] animate-hue mythical-text">NARWHAL</span>
            </h1>

            <p className="text-xl md:text-2xl font-mono text-gray-400 max-w-2xl mx-auto">
                <span className="text-zesty-pink font-bold">USD1 SZN</span> is here for real. 
                <br/>
                Witness the <span className="text-mythical-gold font-bold">Golden Ascension</span>.
            </p>
        </div>

        {/* The Relic (Image) - SPECIAL MYTHIC PORTAL EFFECT */}
        <div className="relative w-full max-w-md aspect-square mb-16 group perspective-1000">
            
            {/* 1. The Holy Aura (Pulsing background) */}
            <div className="absolute inset-0 bg-holy-light rounded-full blur-[80px] opacity-40 group-hover:opacity-70 transition-opacity duration-1000 animate-pulse-fast"></div>
            
            {/* 2. The Golden Gate (Spinning Rings) */}
            <div className="absolute -inset-4 border-2 border-mythical-gold/30 rounded-full animate-spin-slow"></div>
            <div className="absolute -inset-8 border border-dashed border-zesty-cyan/30 rounded-full animate-spin-reverse"></div>
            <div className="absolute -inset-12 border border-dotted border-zesty-pink/20 rounded-full animate-spin-slow opacity-50"></div>

            {/* 3. The Image Container */}
            <div className="relative z-10 w-full h-full rounded-full bg-black/40 backdrop-blur-sm border-4 border-mythical-gold/50 shadow-[0_0_50px_rgba(255,215,0,0.3)] group-hover:shadow-[0_0_80px_rgba(255,215,0,0.6)] group-hover:scale-105 transition-all duration-500 overflow-hidden animate-float">
                {/* Inner Shine */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20"></div>
                
                <img 
                    src={IMAGE_URL} 
                    alt="Divine Narwhal" 
                    className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
            </div>

            {/* 4. Floating Runes/Particles */}
            <div className="absolute -right-6 top-10 bg-black/80 backdrop-blur-md border border-mythical-gold p-3 rounded-full animate-float-delayed shadow-[0_0_15px_rgba(255,215,0,0.5)] z-20">
                <Star className="w-6 h-6 text-mythical-gold fill-current" />
            </div>
            <div className="absolute -left-6 bottom-16 bg-black/80 backdrop-blur-md border border-zesty-pink p-3 rounded-full animate-float shadow-[0_0_15px_rgba(255,0,255,0.5)] z-20">
                <Zap className="w-6 h-6 text-zesty-pink fill-current" />
            </div>
        </div>

        {/* The Divine Cap (MCAP ONLY) */}
        <div className="flex justify-center mb-12">
            <div className="bg-zesty-void/40 backdrop-blur-md border border-mythical-gold/30 p-8 rounded-2xl relative overflow-hidden group hover:border-mythical-gold transition-colors duration-300 min-w-[280px] text-center shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                <div className="absolute top-0 right-0 p-4 opacity-20 text-mythical-gold group-hover:opacity-100 transition-opacity">
                    <TrendingUp size={40} />
                </div>
                {/* Glow effect for card */}
                <div className="absolute -inset-1 bg-gradient-to-r from-mythical-gold/0 via-mythical-gold/10 to-mythical-gold/0 opacity-0 group-hover:opacity-100 blur transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="text-sm text-gray-500 font-bold tracking-[0.3em] uppercase mb-2">Divine Cap</div>
                  <div className="text-4xl md:text-5xl font-mono font-bold text-white group-hover:scale-105 transition-transform text-glow">{marketCap}</div>
                </div>
            </div>
        </div>

        {/* Action Altars (Buttons) */}
        <div className="flex flex-col md:flex-row gap-6 w-full max-w-2xl justify-center">
            <a href={BUY_URL} target="_blank" rel="noreferrer" className="flex-1 group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-zesty-pink to-zesty-yellow rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-200 animate-pulse-fast"></div>
                <div className="relative bg-black border border-white/20 hover:border-white rounded-lg p-4 flex items-center justify-center gap-3">
                    <span className="font-comic text-2xl text-white">INITIATE BUY</span>
                    <Zap className="text-zesty-yellow fill-current group-hover:animate-bounce" />
                </div>
            </a>
            
            <div className="flex gap-4">
                 <a href={TWITTER_URL} target="_blank" rel="noreferrer" className="bg-zesty-void border border-gray-700 hover:border-white p-4 rounded-lg flex items-center justify-center transition-colors group">
                    <span className="text-white font-bold font-mono group-hover:text-mythical-gold">X COMM</span>
                 </a>
                 <a href={DEXSCREENER_URL} target="_blank" rel="noreferrer" className="bg-zesty-void border border-zesty-cyan/50 hover:bg-zesty-cyan/20 p-4 rounded-lg flex items-center justify-center transition-colors">
                    <span className="text-zesty-cyan font-bold font-mono">DEX</span>
                 </a>
            </div>
        </div>

        {/* The Contract Scroll */}
        <div className="mt-12 group cursor-pointer" onClick={copyToClipboard}>
            <div className="flex items-center gap-3 bg-black/40 border border-white/10 px-6 py-3 rounded-full hover:border-mythical-gold/50 transition-colors">
                <code className="text-gray-400 font-mono text-sm">{CA}</code>
                {copied ? <Check size={14} className="text-green-500"/> : <Copy size={14} className="text-gray-600 group-hover:text-white"/>}
                <div className="w-px h-4 bg-gray-700"></div>
                <span className="text-xs text-gray-500 uppercase tracking-widest group-hover:text-mythical-gold">Copy Relic ID</span>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;