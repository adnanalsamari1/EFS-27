# EFS 27 — European Football Simulator

EFS 27 is a browser-based football management simulator built as a free personal project. The current build is a playable Romanian-league prototype and the foundation for the wider 55-association project.

## Run locally
```bash
npm install
npm run dev
```

## Current playable prototype
- Responsive Romanian-language management dashboard.
- 16 SuperLiga clubs for the 2026/27 season, with editable estimated ratings.
- 30-round home-and-away regular season, followed by a top-six play-off and bottom-ten play-out.
- Points halved (rounded up) at the split; all matches simulated through the club-strength match engine.
- Round-by-round fixtures, results history, standings and automatic browser saves.
- Three independent career save slots and season archive with champion history.
- Simplified Romanian Cup knockout bracket for the 16 SuperLiga clubs.
- Club editor for overall, attack, midfield, defence and goalkeeper ratings.
- Custom in-game FCSB historical attribution rule.
- UEFA association browser listing all 55 associations.

## Important limitations
This is an early playable prototype, not the finished EFS 27 vision. Romanian club ratings are game estimates, not official ratings. The cup bracket is simplified and currently includes only the 16 SuperLiga clubs. The other 54 associations are registered in the interface but do not yet have verified club databases or playable leagues. Verified squads, player-by-player simulation, official UEFA competitions, second divisions, promotion/relegation, national super cups, full editor assets, maps and licensed logos/kits remain in development.

Career data is stored locally in the browser and does not sync across devices. The app is designed for static hosting. GitHub Pages must be enabled in the repository settings with **Settings → Pages → Source → GitHub Actions** before the automatic deployment can publish the site.

All real-world data and brand assets must be sourced and used lawfully.
