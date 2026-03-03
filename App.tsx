import React from 'react';
import Hero from './components/Hero';
import GameLoop from './components/GameLoop';
import BuildingMechanics from './components/BuildingMechanics';
import RarityGuide from './components/RarityGuide';
import StormTracker from './components/StormTracker';
import AICoach from './components/AICoach';

const App: React.FC = () => {
  return (
    <main className="min-h-screen bg-slate-900 text-white overflow-x-hidden font-sans">
      <Hero />
      
      <div className="space-y-0">
        <section className="fortnite-gradient border-b border-indigo-800/50">
           <GameLoop />
        </section>
        
        <section className="bg-slate-900">
           <BuildingMechanics />
        </section>

        <section className="bg-gradient-to-br from-slate-900 to-indigo-950 border-y border-indigo-900">
           <StormTracker />
        </section>

        <section className="bg-slate-900">
           <RarityGuide />
        </section>

        <section className="bg-[url('https://picsum.photos/seed/fortnitebg/1920/1080')] bg-cover bg-fixed relative">
           <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm"></div>
           <div className="relative z-10">
              <AICoach />
           </div>
        </section>
      </div>

      <footer className="bg-black py-8 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Fortnite Visualizer. Not affiliated with Epic Games.</p>
        <p className="mt-2">Powered by Gemini AI</p>
      </footer>
    </main>
  );
};

export default App;