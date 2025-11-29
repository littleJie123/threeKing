import { Unit, Position, Tile, GameState, Faction, TerrainType } from '../types';
import { GRID_SIZE, TERRAIN_CONFIG } from '../constants';

// --- Pathfinding & Grid Helpers ---

export const getTileAt = (x: number, y: number, map: Tile[][]): Tile | null => {
  if (x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE) {
    return map[y][x];
  }
  return null;
};

export const getUnitAt = (pos: Position, units: Unit[]): Unit | undefined => {
  return units.find(u => u.position.x === pos.x && u.position.y === pos.y);
};

export const getManhattanDistance = (a: Position, b: Position): number => {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
};

// Returns valid movement tiles based on unit movement range and terrain cost (BFS)
export const getValidMoves = (unit: Unit, map: Tile[][], units: Unit[]): Position[] => {
  const start = unit.position;
  const validMoves: Position[] = [];
  const visited = new Map<string, number>(); // Key: "x,y", Value: remaining movement
  const queue: { pos: Position; remainingMove: number }[] = [];

  queue.push({ pos: start, remainingMove: unit.movement });
  visited.set(`${start.x},${start.y}`, unit.movement);
  validMoves.push(start); // Can always stay put

  while (queue.length > 0) {
    const { pos, remainingMove } = queue.shift()!;
    
    // Check neighbors (Up, Down, Left, Right)
    const neighbors = [
      { x: pos.x, y: pos.y - 1 },
      { x: pos.x, y: pos.y + 1 },
      { x: pos.x - 1, y: pos.y },
      { x: pos.x + 1, y: pos.y },
    ];

    for (const n of neighbors) {
      const tile = getTileAt(n.x, n.y, map);
      if (!tile) continue; // Out of bounds

      // Check for units blocking path (cannot move through enemies)
      const unitOnTile = getUnitAt(n, units);
      if (unitOnTile && unitOnTile.faction !== unit.faction) continue; 
      
      const cost = TERRAIN_CONFIG[tile.terrain].moveCost;
      const newRemaining = remainingMove - cost;

      if (newRemaining >= 0) {
        const key = `${n.x},${n.y}`;
        // If we found a better path or haven't visited
        if (!visited.has(key) || visited.get(key)! < newRemaining) {
          visited.set(key, newRemaining);
          queue.push({ pos: n, remainingMove: newRemaining });
          
          // Can only stop on a tile if it's not occupied by ANY unit (except self)
          if (!unitOnTile || (unitOnTile.id === unit.id)) {
            // Check if already in list to avoid dupes
            if (!validMoves.some(v => v.x === n.x && v.y === n.y)) {
              validMoves.push(n);
            }
          }
        }
      }
    }
  }

  return validMoves;
};

// Get potential attack targets based on unit range
export const getValidTargets = (unit: Unit, units: Unit[]): Unit[] => {
  return units.filter(target => {
    if (target.faction === unit.faction && unit.type !== 'HEALER') return false; // Can't attack allies (unless healer)
    if (target.faction !== unit.faction && unit.type === 'HEALER') return false; // Healers heal allies
    if (target.currentHp <= 0) return false;
    
    const dist = getManhattanDistance(unit.position, target.position);
    return dist <= unit.range;
  });
};

// Combat Calculation
export const calculateDamage = (attacker: Unit, defender: Unit, terrain: Tile): number => {
  if (attacker.type === 'HEALER') {
    // Healing logic
    return -(attacker.attack + Math.floor(Math.random() * 5)); // Negative damage is healing
  }

  const defenseBonus = TERRAIN_CONFIG[terrain.terrain].defenseBonus;
  const baseDamage = attacker.attack - (defender.defense + defenseBonus);
  const variation = Math.floor(Math.random() * 4) - 2; // +/- 2 randomness
  
  let finalDamage = Math.max(1, baseDamage + variation);
  
  // Critical hit chance (10%)
  if (Math.random() < 0.1) {
    finalDamage = Math.floor(finalDamage * 1.5);
  }

  return finalDamage;
};

// --- Basic AI ---
export const calculateEnemyMoves = (enemies: Unit[], allies: Unit[], map: Tile[][]): { unitId: string, move: Position, action: { type: 'ATTACK' | 'WAIT', targetId?: string } }[] => {
  const actions: any[] = [];

  enemies.forEach(enemy => {
    if (enemy.currentHp <= 0) return;

    // 1. Find closest target
    let closestTarget: Unit | null = null;
    let minDist = Infinity;

    allies.forEach(ally => {
      if (ally.currentHp > 0) {
        const d = getManhattanDistance(enemy.position, ally.position);
        if (d < minDist) {
          minDist = d;
          closestTarget = ally;
        }
      }
    });

    if (!closestTarget) {
      actions.push({ unitId: enemy.id, move: enemy.position, action: { type: 'WAIT' } });
      return;
    }

    // 2. Move towards target
    const validMoves = getValidMoves(enemy, map, [...enemies, ...allies]); // Pass all units to avoid stacking
    
    // Sort moves by distance to target
    validMoves.sort((a, b) => {
      const distA = getManhattanDistance(a, closestTarget!.position);
      const distB = getManhattanDistance(b, closestTarget!.position);
      return distA - distB; // Ascending, closest first
    });

    // Pick best move that allows attacking if possible, otherwise just get close
    // Ideally we stop at max range. For simplicity, we just get as close as possible without overlapping target.
    let bestMove = validMoves[0];
    
    // If we are already in range, we might not need to move much
    // Simplified: Just take the move that puts us closest.
    
    // 3. Decide action
    // Check if can attack from the *new* position (bestMove)
    const mockEnemy = { ...enemy, position: bestMove };
    const targets = getValidTargets(mockEnemy, allies);
    
    if (targets.length > 0) {
      // Attack the weakest
      targets.sort((a, b) => a.currentHp - b.currentHp);
      actions.push({ 
        unitId: enemy.id, 
        move: bestMove, 
        action: { type: 'ATTACK', targetId: targets[0].id } 
      });
    } else {
      actions.push({ 
        unitId: enemy.id, 
        move: bestMove, 
        action: { type: 'WAIT' } 
      });
    }
  });

  return actions;
};
