import React from 'react';
import { Gem, Shield, Zap } from 'lucide-react';

const Tokenomics: React.FC = () => {
  return (
    <section id="tokenomics" className="py-24 bg-zesty-void relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-mythical-gradient opacity-50"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-6xl md:text-8xl font-comic text-center text-white mb-20 drop-shadow-[0_0_15px_rgba(255,0,255,0.5)]">
          SACRED <span className="text-transparent bg-clip-text bg-gradient-to-r from-zesty-cyan to-zesty-pink">GEOMETRY</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="relative group">
                <div className="absolute inset-0 bg-zesty-pink rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative bg-black border border-gray-800 p-8 rounded-2xl h-full hover:border-zesty-pink transition-colors flex flex-col items-center text-center">
                    <div className="bg-zesty-pink/10 p-4 rounded-full mb-6 group-hover:rotate-12 transition-transform">
                        <Gem className="w-12 h-12 text-zesty-pink" />
                    </div>
                    <h3 className="text-2xl font-bold font-comic text-white mb-2">TOTAL SUPPLY</h3>
                    <p className="text-4xl font-mono text-zesty-pink font-bold">1B</p>
                    <p className="text-gray-500 mt-4 text-sm">One Billion Divine Shards</p>
                </div>
            </div>

            {/* Card 2 */}
            <div className="relative group">
                <div className="absolute inset-0 bg-mythical-gold rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative bg-black border border-gray-800 p-8 rounded-2xl h-full hover:border-mythical-gold transition-colors flex flex-col items-center text-center">
                    <div className="bg-mythical-gold/10 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform">
                        <Shield className="w-12 h-12 text-mythical-gold" />
                    </div>
                    <h3 className="text-2xl font-bold font-comic text-white mb-2">TAXES</h3>
                    <p className="text-4xl font-mono text-mythical-gold font-bold">0/0</p>
                    <p className="text-gray-500 mt-4 text-sm">No Tithings Required</p>
                </div>
            </div>

            {/* Card 3 */}
            <div className="relative group">
                <div className="absolute inset-0 bg-zesty-cyan rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative bg-black border border-gray-800 p-8 rounded-2xl h-full hover:border-zesty-cyan transition-colors flex flex-col items-center text-center">
                    <div className="bg-zesty-cyan/10 p-4 rounded-full mb-6 group-hover:animate-pulse">
                        <Zap className="w-12 h-12 text-zesty-cyan" />
                    </div>
                    <h3 className="text-2xl font-bold font-comic text-white mb-2">LIQUIDITY</h3>
                    <p className="text-4xl font-mono text-zesty-cyan font-bold">BURNED</p>
                    <p className="text-gray-500 mt-4 text-sm">Offered to the Void</p>
                </div>
            </div>

        </div>

        {/* Bottom Text */}
        <div className="mt-20 text-center">
            <p className="text-mythical-gold font-mono text-sm tracking-[0.5em] animate-pulse">PURE ZEST. NO CORRUPTION.</p>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;