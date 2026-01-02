import React from 'react';
import { Twitter, Send } from 'lucide-react';
import { DEXSCREENER_URL, TWITTER_URL, TELEGRAM_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t-4 border-zesty-pink relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
      
      <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center relative z-10">
        
        <h2 className="text-6xl font-comic text-white mb-8 trippy-text">
          JOIN THE <span className="text-zesty-cyan">$SZN</span>
        </h2>

        <div className="flex gap-8 mb-8">
            <a href={TWITTER_URL} target="_blank" rel="noreferrer" className="group bg-black border-2 border-white p-4 rounded-2xl hover:bg-zesty-pink hover:border-zesty-pink hover:rotate-6 transition-all shadow-[4px_4px_0px_white] hover:shadow-[4px_4px_0px_black] hover:-translate-y-1">
                <Twitter size={32} className="text-white" />
            </a>
            <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="group bg-black border-2 border-white p-4 rounded-2xl hover:bg-zesty-cyan hover:border-zesty-cyan hover:-rotate-6 transition-all shadow-[4px_4px_0px_white] hover:shadow-[4px_4px_0px_black] hover:-translate-y-1">
                <Send size={32} className="text-white" />
            </a>
            <a href={DEXSCREENER_URL} target="_blank" rel="noreferrer" className="group bg-black border-2 border-white p-4 rounded-2xl hover:bg-zesty-yellow hover:border-zesty-yellow hover:rotate-12 transition-all shadow-[4px_4px_0px_white] hover:shadow-[4px_4px_0px_black] hover:-translate-y-1 flex items-center justify-center w-[68px] h-[68px]">
                <span className="font-bold text-xs group-hover:text-black">DEX</span>
            </a>
        </div>

        <p className="text-gray-500 text-sm max-w-md font-mono">
          $SZN is a meme coin. It has no roadmap, no promises, and purely zesty vibes. 
          Crypto is risky. Don't be a lemon, trade responsibly.
        </p>

        <p className="text-zesty-dark bg-zesty-pink px-2 py-1 font-bold text-xs mt-8 -rotate-2">
          © 2026 SUPER ZESTY NARWHAL
        </p>
      </div>
    </footer>
  );
};

export default Footer;