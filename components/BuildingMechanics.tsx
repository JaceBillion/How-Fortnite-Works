import React from 'react';
import { MATERIALS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const BuildingMechanics: React.FC = () => {
  return (
    <div className="bg-slate-900 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-fortnite text-center text-white mb-4">The Art of Building</h2>
        <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
          In 'Build' modes, you harvest materials to create cover. Knowing which material to use is critical for survival.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Chart Section */}
          <div className="bg-slate-800 p-6 rounded-3xl shadow-xl border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-6 pl-4 border-l-4 border-cyan-400">Material Stats Comparison</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={MATERIALS}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis type="number" stroke="#94a3b8" />
                  <YAxis dataKey="name" type="category" stroke="#fff" width={60} fontWeight="bold" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend />
                  <Bar dataKey="health" name="Max Health" fill="#3b82f6" radius={[0, 4, 4, 0]}>
                     {MATERIALS.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} />
                      ))}
                  </Bar>
                  <Bar dataKey="buildTime" name="Build Time (s)" fill="#10b981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-500 mt-4 text-center">*Values approximate for standard walls</p>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 gap-4">
             {MATERIALS.map((mat) => (
               <div key={mat.name} className="flex items-center p-4 bg-slate-800 rounded-xl border-l-8 hover:bg-slate-750 transition" style={{ borderLeftColor: mat.color }}>
                  <div className="mr-4 p-3 rounded-full bg-slate-900 shadow-inner text-2xl">
                    {mat.name === 'Wood' && '🪵'}
                    {mat.name === 'Brick' && '🧱'}
                    {mat.name === 'Metal' && '🔩'}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{mat.name}</h4>
                    <p className="text-sm text-slate-400">
                      {mat.name === 'Wood' && 'Use for rushing & quick defense. Farms fast, breaks fast.'}
                      {mat.name === 'Brick' && 'Good balance. Use for extended fights.'}
                      {mat.name === 'Metal' && 'The strongest. Save for end-game bases (tarps).'}
                    </p>
                  </div>
               </div>
             ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default BuildingMechanics;