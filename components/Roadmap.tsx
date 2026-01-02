import React from 'react';

const Roadmap: React.FC = () => {
  const phases = [
    {
      title: "AWAKENING",
      desc: "The Narwhal opens its eyes. DexScreener verified. The first disciples gather.",
      status: "completed"
    },
    {
      title: "CONVERGENCE",
      desc: "10,000 Cult Members. CEX Listings. The Zest spreads beyond the blockchain.",
      status: "active"
    },
    {
      title: "ASCENSION",
      desc: "USD1 SZN takes over. $SZN becomes the standard unit of zest. Galactic expansion.",
      status: "future"
    }
  ];

  return (
    <section className="py-24 bg-black relative">
        <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-5xl md:text-7xl font-comic text-center text-white mb-20">
                THE <span className="text-gray-700">PATH</span>
            </h2>

            <div className="max-w-4xl mx-auto space-y-8">
                {phases.map((phase, index) => (
                    <div 
                        key={index} 
                        className={`flex flex-col md:flex-row gap-6 p-8 rounded-2xl border ${phase.status === 'active' ? 'border-mythical-gold bg-mythical-gold/5' : 'border-gray-800 bg-gray-900/50'} transition-all`}
                    >
                        <div className="md:w-1/4">
                            <span className={`text-6xl font-black ${phase.status === 'active' ? 'text-mythical-gold' : 'text-gray-800'}`}>
                                0{index + 1}
                            </span>
                        </div>
                        <div className="md:w-3/4">
                            <h3 className={`text-2xl font-bold font-comic mb-2 ${phase.status === 'active' ? 'text-white' : 'text-gray-400'}`}>
                                {phase.title}
                            </h3>
                            <p className="text-gray-500 font-mono">
                                {phase.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Roadmap;