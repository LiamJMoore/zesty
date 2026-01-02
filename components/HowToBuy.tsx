import React from 'react';
import { Wallet, ArrowRight, Coins, Search } from 'lucide-react';
import { CA } from '../constants';

const HowToBuy: React.FC = () => {
  const steps = [
    {
      icon: <Wallet className="w-8 h-8 text-zesty-pink" />,
      title: "Create Wallet",
      desc: "Download Phantom. Don't use a boomer exchange wallet."
    },
    {
      icon: <Coins className="w-8 h-8 text-mythical-gold" />,
      title: "Get SOL",
      desc: "Buy SOL. Sell your kidney if you have to. You need gas."
    },
    {
      icon: <Search className="w-8 h-8 text-zesty-cyan" />,
      title: "Go to Raydium",
      desc: "Connect to Raydium or Jupiter. Paste the $SZN CA below."
    },
    {
      icon: <ArrowRight className="w-8 h-8 text-white" />,
      title: "Swap for $SZN",
      desc: "Swap SOL for $SZN. Welcome to the Super Zesty Narwhal club."
    }
  ];

  return (
    <section id="how-to-buy" className="py-24 bg-zesty-void relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-zesty-pink/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-zesty-cyan/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-5xl md:text-7xl font-comic text-center text-white mb-16">
          HOW TO <span className="text-mythical-gold">BUY</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="bg-gray-900/80 backdrop-blur border border-gray-800 p-6 rounded-2xl relative group hover:border-mythical-gold transition-all duration-300 hover:-translate-y-2">
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700 font-comic text-xl text-white group-hover:bg-mythical-gold group-hover:text-black transition-colors shadow-lg">
                {index + 1}
              </div>
              <div className="mb-6 bg-gray-800/50 w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform border border-gray-700">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold font-comic text-white mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <div className="inline-block bg-gray-900 border border-mythical-gold/30 p-6 rounded-2xl max-w-2xl w-full hover:border-mythical-gold transition-colors shadow-[0_0_20px_rgba(255,215,0,0.1)]">
                 <p className="text-mythical-gold text-xs mb-2 uppercase tracking-widest font-bold">Contract Address</p>
                 <div className="flex items-center justify-center bg-black/50 p-3 rounded-lg border border-gray-800">
                    <code className="text-white font-mono select-all text-sm sm:text-lg break-all">{CA}</code>
                 </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default HowToBuy;