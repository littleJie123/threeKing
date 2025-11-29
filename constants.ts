import { UnitType, TerrainType, Tile } from './types';

export const GRID_SIZE = 10;
export const TILE_SIZE = 64; // Pixels

export const TERRAIN_CONFIG: Record<string, { moveCost: number, defenseBonus: number, color: string, symbol: string }> = {
  [TerrainType.PLAINS]: { moveCost: 1, defenseBonus: 0, color: 'bg-green-700/80', symbol: '' },
  [TerrainType.FOREST]: { moveCost: 2, defenseBonus: 1, color: 'bg-green-900', symbol: '🌲' },
  [TerrainType.MOUNTAIN]: { moveCost: 99, defenseBonus: 2, color: 'bg-stone-600', symbol: '⛰️' }, // Impassable for most
  [TerrainType.WATER]: { moveCost: 3, defenseBonus: 0, color: 'bg-blue-600', symbol: '🌊' },
  [TerrainType.FORT]: { moveCost: 1, defenseBonus: 2, color: 'bg-stone-800 border-2 border-stone-500', symbol: '🏯' },
};

export const UNIT_STATS: Record<UnitType, { maxHp: number, attack: number, defense: number, movement: number, range: number, cost: number }> = {
  INFANTRY: { maxHp: 100, attack: 25, defense: 10, movement: 3, range: 1, cost: 100 },
  CAVALRY: { maxHp: 120, attack: 30, defense: 5, movement: 5, range: 1, cost: 200 },
  ARCHER: { maxHp: 70, attack: 20, defense: 2, movement: 3, range: 2, cost: 150 },
  HEALER: { maxHp: 60, attack: 10, defense: 2, movement: 3, range: 1, cost: 120 }, // Attack acts as heal
};

export const INITIAL_GOLD = 500;
