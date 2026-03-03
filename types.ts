export interface GamePhase {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface MaterialStat {
  name: string;
  health: number;
  buildTime: number;
  maxStack: number;
  color: string;
}

export interface WeaponRarity {
  name: string;
  color: string;
  description: string;
  damageMultiplier: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}