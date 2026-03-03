import React, { useState } from 'react';
import { GAME_PHASES } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const GameLoop: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const nextStep = () => setActiveStep((prev) => (prev + 1) % GAME_PHASES.length);
  const prevStep = () => setActiveStep((prev) => (prev - 1 + GAME_PHASES.length) % GAME_PHASES.length);

  return (
    <div id="gameloop" className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl font-fortnite text-center text-white mb-12 uppercase tracking-wide">The Gameplay Loop</h2>
      
      <div className="flex flex-col md:flex-row items-center justify-center gap-8">
        
        {/* Navigation - Left */}
        <button onClick={prevStep} className="p-3 bg-indigo-700 rounded-full hover:bg-indigo-600 transition hidden md:block">
          <ChevronLeft size={32} />
        </button>

        {/* Card */}
        <div className="w-full max-w-3xl h-[400px] relative bg-slate-800 rounded-3xl border-4 border-indigo-500 overflow-hidden shadow-2xl">
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex flex-col md:flex-row"
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2 h-48 md:h-full bg-slate-700 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-indigo-900/50 mix-blend-multiply z-10" />
                 <span className="text-9xl z-0 opacity-20 absolute select-none">{GAME_PHASES[activeStep].icon}</span>
                 <div className="z-20 text-8xl drop-shadow-2xl animate-bounce">
                    {GAME_PHASES[activeStep].icon}
                 </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 p-8 flex flex-col justify-center bg-slate-800">
                <div className="flex items-center gap-4 mb-4">
                    <span className="bg-yellow-400 text-black font-bold px-3 py-1 rounded text-sm">PHASE {activeStep + 1}</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">{GAME_PHASES[activeStep].title}</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  {GAME_PHASES[activeStep].description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation - Right */}
        <button onClick={nextStep} className="p-3 bg-indigo-700 rounded-full hover:bg-indigo-600 transition hidden md:block">
          <ChevronRight size={32} />
        </button>
      </div>

      {/* Mobile Nav */}
      <div className="flex justify-center gap-4 mt-8 md:hidden">
         <button onClick={prevStep} className="px-6 py-2 bg-indigo-700 rounded-lg font-bold">Prev</button>
         <button onClick={nextStep} className="px-6 py-2 bg-indigo-700 rounded-lg font-bold">Next</button>
      </div>

      {/* Progress Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {GAME_PHASES.map((_, idx) => (
          <div 
            key={idx} 
            onClick={() => setActiveStep(idx)}
            className={`h-3 w-3 rounded-full cursor-pointer transition-all ${idx === activeStep ? 'bg-yellow-400 w-8' : 'bg-slate-600'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default GameLoop;