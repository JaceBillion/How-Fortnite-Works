import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

const StormTracker: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [phase, setPhase] = useState(0);

  // Storm phases data: radius percentages
  const stormPhases = [100, 70, 50, 25, 10, 0];
  const phaseNames = ["Safe", "Zone 1", "Zone 2", "Zone 3", "End Game", "Closed"];

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 400;
    const height = 400;
    const center = width / 2;
    const maxRadius = width / 2 - 20;

    const svg = d3.select(svgRef.current);
    
    // Clear previous
    svg.selectAll("*").remove();

    // Background Map (abstract)
    svg.append("rect")
       .attr("width", width)
       .attr("height", height)
       .attr("fill", "#10b981") // Green map
       .attr("rx", 20);
    
    // Grid lines for map feel
    for (let i = 0; i < width; i += 40) {
       svg.append("line")
          .attr("x1", i).attr("y1", 0)
          .attr("x2", i).attr("y2", height)
          .attr("stroke", "rgba(0,0,0,0.1)")
          .attr("stroke-width", 1);
       svg.append("line")
          .attr("x1", 0).attr("y1", i)
          .attr("x2", width).attr("y2", i)
          .attr("stroke", "rgba(0,0,0,0.1)")
          .attr("stroke-width", 1);
    }

    // The Storm Circle
    const currentRadius = (maxRadius * stormPhases[phase]) / 100;

    // Storm area (Purple overlay with hole)
    // We use a path that covers the whole rect but cuts out the circle
    const stormPath = d3.path();
    stormPath.rect(0, 0, width, height);
    stormPath.arc(center, center, currentRadius, 0, Math.PI * 2, true); // true = anticlockwise for cutout

    svg.append("path")
       .attr("d", stormPath.toString())
       .attr("fill", "rgba(123, 44, 191, 0.6)")
       .attr("fill-rule", "evenodd")
       .transition()
       .duration(1000)
       .attr("d", stormPath.toString()); // Just initiating

    // Safe Zone Border
    svg.append("circle")
       .attr("cx", center)
       .attr("cy", center)
       .attr("r", currentRadius)
       .attr("fill", "none")
       .attr("stroke", "white")
       .attr("stroke-width", 2)
       .attr("stroke-dasharray", "5,5");

    // Player Marker (Random position inside safe zone for demo)
    if (phase < 5) {
        svg.append("circle")
           .attr("cx", center + (Math.random() * 20 - 10))
           .attr("cy", center + (Math.random() * 20 - 10))
           .attr("r", 5)
           .attr("fill", "yellow")
           .attr("stroke", "black");
    }

  }, [phase]);

  return (
    <div className="py-20 bg-indigo-950 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        <div className="flex-1 text-center md:text-left">
           <h2 className="text-4xl font-fortnite text-white mb-6">The Storm</h2>
           <p className="text-slate-300 text-lg mb-6">
             The Storm is the mechanic that forces players together. 
             If you are outside the white circle when the timer ends, you take damage (DPS).
           </p>
           
           <div className="bg-slate-900 p-6 rounded-2xl border border-indigo-700">
             <h4 className="text-xl font-bold text-yellow-400 mb-2">Current Phase: {phaseNames[phase]}</h4>
             <p className="text-sm text-slate-400 mb-6">
                Damage increases as the game progresses. In the final zones, the storm moves dynamically!
             </p>

             <div className="flex gap-2 justify-center md:justify-start flex-wrap">
               {stormPhases.map((_, idx) => (
                 <button
                   key={idx}
                   onClick={() => setPhase(idx)}
                   className={`px-4 py-2 rounded font-bold text-sm transition ${idx === phase ? 'bg-purple-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
                 >
                   Zone {idx}
                 </button>
               ))}
             </div>
           </div>
        </div>

        <div className="flex-1 flex justify-center">
            <div className="relative">
                <svg ref={svgRef} width="400" height="400" className="rounded-xl shadow-2xl bg-emerald-600 border-4 border-slate-900" />
                <div className="absolute top-4 right-4 bg-black/50 px-3 py-1 rounded text-white text-xs font-mono">
                    MINIMAP
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default StormTracker;