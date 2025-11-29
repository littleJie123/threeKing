import { GoogleGenAI } from "@google/genai";
import { GameState, Unit } from "../types";

const createClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const getStrategicAdvice = async (gameState: GameState): Promise<string> => {
  const ai = createClient();
  if (!ai) return "Military Advisor: API Key is missing. I cannot survey the battlefield.";

  // Simplify the state for the prompt to save tokens and reduce noise
  const simplifiedState = {
    turn: gameState.turnCount,
    gold: gameState.gold,
    myUnits: gameState.units.filter(u => u.faction === 'PLAYER').map(u => ({
      type: u.type, hp: u.currentHp, pos: u.position
    })),
    enemyUnits: gameState.units.filter(u => u.faction === 'ENEMY').map(u => ({
      type: u.type, hp: u.currentHp, pos: u.position
    })),
  };

  const prompt = `
    You are a wise military strategist from the Three Kingdoms era (like Zhuge Liang or Sima Yi).
    Analyze the current battle state and provide a short, tactical piece of advice (max 2 sentences).
    Do not use JSON format in response, just speak naturally in character.
    
    Battle State:
    ${JSON.stringify(simplifiedState)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "The stars are clouded... I cannot see the future clearly.";
  } catch (error) {
    console.error("Gemini Advisor Error:", error);
    return "My lord, the messengers have been intercepted (Network Error).";
  }
};

export const generateBattleLog = async (attacker: Unit, defender: Unit, damage: number, isKill: boolean): Promise<string> => {
    // Optional: Use AI to generate flavor text for combat logs
    // Skipping for now to preserve quota/latency for the main advisor, 
    // but the architecture allows it.
    return "";
}
