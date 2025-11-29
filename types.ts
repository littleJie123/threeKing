export type Faction = 'PLAYER' | 'ENEMY';
export type UnitType = 'INFANTRY' | 'CAVALRY' | 'ARCHER' | 'HEALER';
export type GamePhase = 'MENU' | 'PREPARATION' | 'BATTLE_PLAYER' | 'BATTLE_ENEMY' | 'GAME_OVER' | 'VICTORY';

export interface Position {
  x: number;
  y: number;
}

export interface Unit {
  id: string;
  name: string;
  type: UnitType;
  faction: Faction;
  maxHp: number;
  currentHp: number;
  attack: number;
  defense: number;
  movement: number;
  range: number;
  position: Position;
  hasMoved: boolean;
  hasActed: boolean;
  avatar: string; // Emoji or placeholder URL
}

export interface Tile {
  x: number;
  y: number;
  terrain: 'PLAINS' | 'FOREST' | 'MOUNTAIN' | 'WATER' | 'FORT';
  moveCost: number;
  defenseBonus: number;
}

export interface GameState {
  phase: GamePhase;
  turnCount: number;
  gold: number;
  units: Unit[];
  selectedUnitId: string | null;
  validMoveTiles: Position[];
  validAttackTargets: string[]; // Unit IDs
  logs: string[];
}

export enum TerrainType {
  PLAINS = 'PLAINS',
  FOREST = 'FOREST',
  MOUNTAIN = 'MOUNTAIN',
  WATER = 'WATER',
  FORT = 'FORT'
}
