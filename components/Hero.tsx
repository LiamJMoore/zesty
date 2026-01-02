import React, { useState, useEffect } from 'react';
import { Copy, Check, ExternalLink, Zap, TrendingUp, Users, DollarSign } from 'lucide-react';
import { CA, DEXSCREENER_URL, BUY_URL, IMAGE_URL, RPC_URL } from '../constants';

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [marketCap, setMarketCap] = useState<string>("Loading...");
  const [price, setPrice] = useState<string>("Loading...");
  const [holders, setHolders] = useState<string>("Loading...");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Fetch Price and Market Cap from DexScreener
        const dexRes = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${CA}`);
        const dexData = await dexRes.json();
        
        if (dexData.pairs && dexData.pairs.length > 0) {
          const mainPair = dexData.pairs[0];
          setPrice(`$${parseFloat(mainPair.priceUsd).toFixed(6)}`);
          setMarketCap(`$${(mainPair.fdv / 1000).toFixed(1)}K`); // Showing in K for meme style or adjust logic
          if (mainPair.fdv > 1000000) {
             setMarketCap(`$${(mainPair.fdv / 1000000).toFixed(2)}M`);
          }
        }

        // 2. Fetch Holders using Helius RPC (optimized with dataSlice)
        const response = await fetch(RPC_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jsonrpc: '2.0',
                id: 1,
                method: 'getProgramAccounts',
                params: [
                    'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
                    {
                        encoding: 'jsonParsed',
                        filters: [
                            { dataSize: 165 },
                            { memcmp: { offset: 0, bytes: CA } }
                        ],
                        dataSlice: { offset: 0, length: 0 } // Optimization: Don't download data, just count
                    }
                ]
            })
        });
        const data = await response.json();
        if (data.result) {
            setHolders(data.result.length.toLocaleString());
        }
      } catch (e) {
        console.error("Failed to fetch data", e);
        setPrice("ZESTY");
        setMarketCap("MOON");
        setHolders("MANY");
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      
      {/* Trippy V2 Backgrounds */}
      <div className="absolute inset-0 bg-zesty-dark z-0">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,#FF00FF_0%,transparent_50%)] animate-pulse-fast"></div>
          <div className="absolute top-0 right-0 w-full h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,#222_20px,#222_40px)] opacity-10"></div>
          <div className="absolute -inset-[50%] animate-[spin_60s_linear_infinite] opacity-20">
             <div className="w-full h-full bg-[conic-gradient(from_0deg,transparent_0deg,#FF00FF_90deg,transparent_180deg,#00FFFF_270deg,transparent_360deg)] blur-3xl"></div>
          </div>
      </div>

      <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-12 items-center relative">
        
        {/* Left Content */}
        <div className="text-center md:text-left space-y-8">
          <div className="inline-block bg-black/50 border-2 border-zesty-yellow rounded-none skew-x-[-12deg] px-6 py-2 mb-4 animate-wiggle shadow-[4px_4px_0px_#FAFF00]">
            <span className="text-zesty-yellow font-black uppercase tracking-widest text-lg skew-x-[12deg] inline-block">🍋 The Zestiest Coin on Sol</span>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-comic text-white leading-[0.85] drop-shadow-[0_0_15px_rgba(255,0,255,0.8)]">
            SUPER <span className="text-transparent bg-clip-text bg-gradient-to-r from-zesty-pink via-zesty-yellow to-zesty-cyan animate-hue">ZESTY</span> <br />
            <span className="text-white trippy-text glitch-text">NARWHAL</span>
          </h1>
          
          {/* Live Data Dashboard */}
          <div className="grid grid-cols-3 gap-2 md:gap-4 my-8">
            <div className="glass-panel p-2 md:p-4 rounded-xl border-t-2 border-zesty-pink text-center group hover:bg-zesty-pink/20 transition-colors">
                <div className="flex justify-center mb-1 text-zesty-pink"><DollarSign className="w-6 h-6" /></div>
                <div className="text-xs text-gray-400 uppercase font-bold">Price</div>
                <div className="text-lg md:text-2xl font-mono font-bold text-white group-hover:scale-110 transition-transform">{price}</div>
            </div>
            <div className="glass-panel p-2 md:p-4 rounded-xl border-t-2 border-zesty-cyan text-center group hover:bg-zesty-cyan/20 transition-colors">
                <div className="flex justify-center mb-1 text-zesty-cyan"><TrendingUp className="w-6 h-6" /></div>
                <div className="text-xs text-gray-400 uppercase font-bold">MCap</div>
                <div className="text-lg md:text-2xl font-mono font-bold text-white group-hover:scale-110 transition-transform">{marketCap}</div>
            </div>
            <div className="glass-panel p-2 md:p-4 rounded-xl border-t-2 border-zesty-yellow text-center group hover:bg-zesty-yellow/20 transition-colors">
                <div className="flex justify-center mb-1 text-zesty-yellow"><Users className="w-6 h-6" /></div>
                <div className="text-xs text-gray-400 uppercase font-bold">Holders</div>
                <div className="text-lg md:text-2xl font-mono font-bold text-white group-hover:scale-110 transition-transform">{holders}</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <a 
              href={BUY_URL}
              target="_blank"
              rel="noreferrer"
              className="relative group bg-zesty-pink text-white font-comic text-3xl py-4 px-10 rounded-xl overflow-hidden transform hover:scale-105 transition-all border-4 border-black shadow-[8px_8px_0px_#00FFFF] hover:shadow-[4px_4px_0px_#00FFFF] hover:translate-x-[4px] hover:translate-y-[4px]"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></span>
              <span className="relative flex items-center gap-2">BUY $SZN <Zap className="fill-zesty-yellow text-black w-8 h-8"/></span>
            </a>
          </div>

          {/* CA Box */}
          <div className="bg-black/80 backdrop-blur border-2 border-dashed border-gray-600 rounded-xl p-4 max-w-md mx-auto md:mx-0">
             <div className="flex items-center gap-2 bg-gray-900 rounded-lg p-3 border border-gray-700">
                <code className="text-zesty-cyan font-mono text-sm sm:text-base truncate flex-1 select-all">
                  {CA}
                </code>
                <button 
                  onClick={copyToClipboard}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {copied ? <Check className="text-green-500 w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
             </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center group perspective-1000">
          <div className="absolute inset-0 bg-gradient-to-r from-zesty-pink to-zesty-cyan rounded-full blur-[80px] opacity-60 animate-pulse"></div>
          <img 
            src={IMAGE_URL} 
            alt="Super Zesty Narwhal" 
            className="relative z-10 w-full max-w-lg rounded-3xl transform group-hover:rotate-y-12 group-hover:rotate-x-12 transition-transform duration-500 shadow-[0_0_50px_rgba(0,255,255,0.5)] border-4 border-zesty-yellow/50 animate-float"
          />
          
          {/* Trippy Elements */}
          <div className="absolute -top-20 -right-20 text-8xl animate-bounce delay-700 opacity-80 filter hue-rotate-90">🍋</div>
          <div className="absolute bottom-20 -left-20 text-8xl animate-bounce delay-300 opacity-80">🌊</div>
        </div>

      </div>
    </section>
  );
};

export default Hero;