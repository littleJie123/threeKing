# Three Kingdoms Tactics (三国战记)

A browser-based turn-based strategy game inspired by *Legend of Cao Cao* (曹操传) and *Romance of the Three Kingdoms* (三国志). Built with HTML, React, TypeScript, and Tailwind CSS.

## Features

- **Turn-Based Combat**: Classic grid-based tactical battles.
- **Terrain System**: Strategic map with Forests, Mountains, Water, and Forts affecting movement and defense.
- **Unit Classes**: Infantry, Cavalry, Archers, and Healers with distinct stats and avatars.
- **AI Military Advisor**: Integrated with Google Gemini API to provide real-time strategic advice based on the battlefield state.
- **Retro Aesthetic**: Dark UI with pixel-art style emoji avatars and tactical overlays.

## Project Structure

- `index.html`: Main entry point.
- `src/`: (Conceptually)
    - `App.tsx`: Main game loop and UI rendering.
    - `services/gameLogic.ts`: Core algorithms for pathfinding (BFS), damage calculation, and AI.
    - `services/geminiService.ts`: Integration with Google GenAI SDK.

## How to Run

1. **Prerequisites**: Ensure you have a Google Gemini API Key configured in your environment as `process.env.API_KEY` (or injected via your build tool).
2. **Local Server**: Because this project uses ES Modules directly in the browser, you must serve it via a local web server (opening the file directly won't work due to CORS).
   - VS Code: Use "Live Server" extension.
   - Python: `python -m http.server`
   - Node: `npx serve`

## Future Roadmap

- [ ] Save/Load System
- [ ] Campaign Mode (Multiple stages)
- [ ] Packaging as Desktop App (using Electron or Tauri)

## License

MIT
