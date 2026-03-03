import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-[60vh] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-indigo-900 to-purple-900">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080')] opacity-20 bg-cover bg-center mix-blend-overlay"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center px-4"
      >
        <h1 className="font-fortnite text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500 drop-shadow-lg tracking-wider mb-4">
          HOW FORTNITE WORKS
        </h1>
        <p className="text-xl md:text-2xl text-cyan-200 font-semibold max-w-2xl mx-auto drop-shadow-md">
          Drop in, loot up, build (or don't), and be the last one standing.
        </p>
      </motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
        className="mt-8 z-10"
      >
        <button 
          onClick={() => document.getElementById('gameloop')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-yellow-400 hover:bg-yellow-300 text-black font-fortnite text-2xl py-3 px-8 rounded-xl transform transition hover:scale-110 hover:rotate-2 shadow-xl"
        >
          START THE TOUR
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;