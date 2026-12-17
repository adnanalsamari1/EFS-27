# EFS 27 — European Football Simulator

EFS 27 is an ambitious browser-based football management simulator. This repository contains the first playable UI prototype.

## Run locally
```bash
npm install
npm run dev
```

## Current prototype (0.1.0)
- Romanian-language responsive dashboard.
- Select a club from a small illustrative Romanian test set.
- Basic league table and instant, simplified matchday simulation.
- Club strength editor (overall, attack, midfield, defence, goalkeeper).
- Career data saved automatically in the current browser using localStorage.

## Important scope notes
This is an early prototype, not a complete or verified 2026/27 football database. Club list, ratings and match results are illustrative test data. It does not yet include verified squads, all 55 UEFA associations, official competition formats, real fixtures, transfers, player simulation, or licensed club marks/kits. The match engine is intentionally simple and uses random scores.

Saves are local to the browser and are not synced between devices. The app is designed to be hosted as a static site on GitHub Pages.

## Roadmap
1. Data model for all UEFA associations and domestic competition rules.
2. Verified club/division data and season setup.
3. Proper fixtures, standings, playoffs and promotion/relegation.
4. UEFA competition qualification, draws and tournament simulation.
5. Players, squads, match engine and detailed statistics.
6. Editor mode, historical archives, maps and visual assets.

All real-world data and brand assets must be sourced and used lawfully.
