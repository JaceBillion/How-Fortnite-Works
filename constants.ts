import { GamePhase, MaterialStat, WeaponRarity } from './types';

export const GAME_PHASES: GamePhase[] = [
  {
    id: 1,
    title: "The Drop",
    description: "Jump from the Battle Bus. Choose a landing spot (POI) based on your playstyle: hot drops for action, edge of map for safety.",
    icon: "🪂"
  },
  {
    id: 2,
    title: "Loot Up",
    description: "Find chests, floor loot, and ammo boxes. Prioritize shields (Minis, Big Pots) and a shotgun/AR loadout.",
    icon: "🎒"
  },
  {
    id: 3,
    title: "Farm & Rotate",
    description: "Harvest materials (Wood, Brick, Metal) if in Build mode. Move towards the circle to avoid the Storm.",
    icon: "⛏️"
  },
  {
    id: 4,
    title: "End Game",
    description: "The circle is tiny. High ground is king. Use mobility items to reposition and eliminate the last survivors.",
    icon: "👑"
  }
];

export const MATERIALS: MaterialStat[] = [
  { name: 'Wood', health: 150, buildTime: 5, maxStack: 500, color: '#A0522D' },
  { name: 'Brick', health: 300, buildTime: 12, maxStack: 500, color: '#8B4513' }, // Simplified visual colors
  { name: 'Metal', health: 500, buildTime: 20, maxStack: 500, color: '#708090' },
];

export const RARITIES: WeaponRarity[] = [
  { name: 'Common', color: 'bg-gray-400', description: 'Basic stats, found everywhere.', damageMultiplier: 1.0 },
  { name: 'Uncommon', color: 'bg-green-500', description: 'Slightly better accuracy and damage.', damageMultiplier: 1.1 },
  { name: 'Rare', color: 'bg-blue-500', description: 'Reliable mid-game weapons.', damageMultiplier: 1.25 },
  { name: 'Epic', color: 'bg-purple-500', description: 'High damage, faster reloads.', damageMultiplier: 1.4 },
  { name: 'Legendary', color: 'bg-yellow-500', description: 'Top tier, best stats.', damageMultiplier: 1.6 },
];
