# Credits

## Third-party components

| Component | Where | Source | License |
| --- | --- | --- | --- |
| three.js r180 (`three.module.min.js`, `three.core.min.js`) | `web/vendor/`, also inlined into `web/index.html` | https://github.com/mrdoob/three.js | MIT, Copyright © 2010-2025 three.js authors. See [web/vendor/THREE-LICENSE.txt](web/vendor/THREE-LICENSE.txt) |

That is the only third-party code or asset in this repository.

- **Fonts:** none are bundled. The game uses fonts already installed on the player's device (for example Arial Rounded MT Bold, Trebuchet MS and Arial, falling back to the system sans-serif).
- **Images, 3D models and textures:** none are bundled. Every model and texture is generated in code (three.js geometry and canvas drawing).
- **Audio:** none is bundled. All sound is synthesized at runtime with the Web Audio API.
- **Trailer:** in-engine footage of this game with its own procedural sound. No third-party music.

## Facts

The "Did you know?" cards in `web/facts.js` are short paraphrases of San Francisco's public curbside recycling rules, written for this game.

## Made by

Created by Jared Friedman with Astra 6.3, YC's AI game builder (https://astra-games.ycombinator.com). Part of How the Bay Works (https://howthebayworks.com).
