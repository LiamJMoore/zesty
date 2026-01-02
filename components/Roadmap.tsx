import React from 'react';

const Roadmap: React.FC = () => {
  const phases = [
    {
      title: "Phase 1: The Squeeze",
      items: ["Launch on Solana", "DexScreener Update", "Meme Takeover", "1000 Holders"]
    },
    {
      title: "Phase 2: The Zest",
      items: ["CEX Listings", "Narwhal NFT Collection", "Zest Merch", "10,000 Holders"]
    },
    {
      title: "Phase 3: The Season",
      items: ["USD1 Parity (Joke)", "Global Domination", "Mars Colonization", "More Lemons"]
    }
  ];

  return (
    <section className="py-24 bg-zesty-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#111] to-transparent pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-5xl md:text-7xl font-comic text-center text-white mb-20">
                ROAD<span className="text-zesty-pink">MAP</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
                {phases.map((phase, index) => (
                    <div 
                        key={index} 
                        className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-2xl p-8 hover:border-zesty-cyan transition-all duration-300 hover:-translate-y-2 group"
                    >
                        <div className="text-6xl font-black text-gray-800 absolute top-4 right-4 group-hover:text-gray-700 transition-colors select-none">
                            0{index + 1}
                        </div>
                        <h3 className="text-2xl font-bold font-comic text-zesty-yellow mb-6 relative z-10">
                            {phase.title}
                        </h3>
                        <ul className="space-y-4 relative z-10">
                            {phase.items.map((item, i) => (
                                <li key={i} className="flex items-center text-gray-300">
                                    <span className="w-2 h-2 bg-zesty-pink rounded-full mr-3"></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Roadmap;