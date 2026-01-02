import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Tokenomics from './components/Tokenomics';
import Roadmap from './components/Roadmap';
import Footer from './components/Footer';
import HowToBuy from './components/HowToBuy';
import Marquee from './components/Marquee';

function App() {
  return (
    <div className="min-h-screen bg-zesty-dark text-white font-sans selection:bg-zesty-pink selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Tokenomics />
        <HowToBuy />
        <Roadmap />
      </main>
      <Footer />
    </div>
  );
}

export default App;