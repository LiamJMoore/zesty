import React from 'react';
import { Twitter, Send, Crown } from 'lucide-react';
import { DEXSCREENER_URL, TWITTER_URL, TELEGRAM_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zesty-void py-16 border-t border-gray-900 relative">
      <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center relative z-10">
        
        <Crown className="w-12 h-12 text-mythical-gold mb-6 animate-pulse" />
        
        <h2 className="text-4xl md:text-6xl font-comic text-white mb-8">
          ENTER THE <span className="text-zesty-pink">$SZN</span>
        </h2>

        <div className="flex gap-6 mb-12">
            <a href={TWITTER_URL} target="_blank" rel="noreferrer" className="bg-black border border-gray-700 hover:border-white p-3 rounded-full transition-colors">
                <Twitter size={24} className="text-white" />
            </a>
            <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="bg-black border border-gray-700 hover:border-zesty-cyan p-3 rounded-full transition-colors">
                <Send size={24} className="text-white" />
            </a>
        </div>

        <p className="text-gray-600 text-xs max-w-md font-mono mb-8">
          The Prophecy of the Super Zesty Narwhal is inevitable. 
          <br/>
          $SZN is a meme coin for entertainment. Pray to the blockchain responsibly.
        </p>

        <p className="text-gray-800 text-xs font-bold tracking-widest uppercase">
          © 2026 MYTHICAL NARWHAL DAO
        </p>
      </div>
    </footer>
  );
};

export default Footer;