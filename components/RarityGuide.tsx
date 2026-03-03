import React from 'react';
import { RARITIES } from '../constants';

const RarityGuide: React.FC = () => {
  return (
    <div className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl font-fortnite text-center text-white mb-12">Loot Rarity</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {RARITIES.map((rarity) => (
          <div key={rarity.name} className="group relative">
            <div className={`h-48 rounded-2xl ${rarity.color} flex items-center justify-center shadow-lg transform transition group-hover:-translate-y-2`}>
              <div className="text-center">
                 <span className="text-4xl drop-shadow-md">🔫</span>
                 <p className="mt-2 font-fortnite text-xl text-white drop-shadow-md tracking-wider">{rarity.name}</p>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 bg-black/80 backdrop-blur-sm rounded-b-2xl opacity-0 group-hover:opacity-100 transition duration-300">
               <p className="text-xs text-white mb-1 font-bold">Multiplier: x{rarity.damageMultiplier}</p>
               <p className="text-xs text-slate-300">{rarity.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-slate-800 rounded-2xl border border-indigo-500/30 text-center">
         <h3 className="text-xl font-bold text-cyan-400 mb-2">Pro Tip</h3>
         <p className="text-slate-300">
            Always upgrade your weapons at Upgrade Benches using gold bars if you can't find better loot. A Legendary shotgun can one-pump enemies where a Rare one might not!
         </p>
      </div>
    </div>
  );
};

export default RarityGuide;