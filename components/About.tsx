import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-zesty-dark relative overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="text-5xl md:text-7xl font-comic text-white mb-8">
            WTF IS <span className="text-zesty-yellow">USD1 SEASON?</span>
          </h2>
          
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl border-2 border-zesty-pink shadow-[8px_8px_0px_0px_rgba(255,0,255,1)] transform -rotate-1 hover:rotate-0 transition-transform duration-300">
            <p className="text-xl md:text-2xl leading-relaxed font-sans text-gray-200">
              The timeline is flooded with people screaming about <span className="text-zesty-cyan font-bold">USD1</span>. 
              Is it a stablecoin? Is it a rug? Is it a collective hallucination?
              <br/><br/>
              We don't care. While they wait for a peg, we are already pegging the zest meter to the max.
              <span className="font-bold text-zesty-pink block mt-4 text-3xl font-comic">THIS IS $SZN.</span>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { title: "ZESTY", desc: "Maximum flavor on the blockchain.", icon: "🍋" },
              { title: "NARWHAL", desc: "The unicorn of the sea. But cooler.", icon: "🦄" },
              { title: "SEASON", desc: "It's always $SZN somewhere.", icon: "🌤️" }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-900/50 p-6 rounded-2xl border border-gray-700 hover:border-zesty-cyan transition-colors group">
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <h3 className="text-2xl font-comic text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;