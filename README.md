# Recycling Sorter (PRESORT)

A cozy 3D sorting game: stand on a hand-sort line at a San Francisco recycling pier and get every item into the right cart before it reaches the landfill chute.

**Play it: https://recyclingsorter.com**

![PRESORT at Pier 96, with the Golden Gate Bridge at golden hour](media/poster.jpg)

## What it is

You're the new sorter on Line 3 at a recycling pier on the San Francisco waterfront. Cans, bottles, boxes, chip bags, batteries and the occasional bowling ball come down the belt, and each one goes into one of five carts: Cans, Plastic, Paper, Trash, or Batteries & electronics. Nothing has to be memorized: Lupe, the veteran across the belt, points out each new kind of item the first time it shows up, and Marco reacts to everything. A seven-shift career climbs from a slow first Monday to a full-speed final Tuesday with rushes, pile-ups and lookalike items (paper cup or foam cup?), then unlocks Endless mode. Along the way you collect real San Francisco sorting facts and a book of weird finds.

Everything you see and hear (the pier, the bay, the characters, about 80 items, the sound effects) is generated in code with three.js, canvas and WebAudio. There are no image, model or sound files.

![Gameplay: the five carts, the pick zone and Lupe pointing](media/screenshot.jpg)


## Controls

**Desktop**
- An item in the pick zone glows. Press **1–5** (or **A S D F G**) to send it to that cart. **Space** lets it ride.
- Click an item to select it, or drag it straight into a cart. Clicking a cart sends the glowing item there.
- **Esc** or **P** pauses.

**Phone and tablet** (portrait or landscape)
- Tap a cart to send the glowing item there, or swipe an item toward a cart.
- Tap an item to select it. Tap the magnifier, or tap the item again, for a close-up you can turn with your finger.

## Run it locally

The playable build is a single self-contained file, `web/index.html`. Serve the `web` folder with any static server:

```sh
npx serve web
# or
python3 -m http.server -d web 8000
```

Then open the printed address (for example http://localhost:8000/).

The readable source is the ES modules in `web/` (`game.js` is the main loop; `crew/` holds Lupe and Marco, `props/` the items, `audio/` the sound). After editing them, rebuild `web/index.html` with Node 20 or newer:

```sh
scripts/build.sh
```

The build (`scripts/pack.mjs`) inlines the modules and stylesheets into `scripts/shell.html`. It has no dependencies. Useful URL options: `?touch=1` forces the phone controls on a desktop, `?debug=1` adds an event log and a shift picker.

## How it was made

This game was built with **Astra 6.3**, YC's AI game builder (https://astra-games.ycombinator.com), over **8 prompt turns**: one build brief, then playtest feedback, a trailer brief, two gameplay passes and a mobile pass. Every prompt is in [prompts/history/](prompts/history/), lightly edited. Jared's AI assistant built a quick prototype and concept art first, then relayed Jared's playtest notes as the "client" in later turns.

### What it took

- **Model:** gpt-6.3-astra (Astra 6.3's OpenAI Codex harness, persistent mode)
- **Prompt turns:** 8
- **Agent time:** roughly 44 agent-hours across seven working sessions
- **Compute:** about $430 of model usage

## Part of How the Bay Works

Recycling Sorter is one of six small games about how the Bay Area actually runs: https://howthebayworks.com

- [SF Road Zipper](https://sfroadzipper.com)
- [Cargo Crane Operator](https://cargocraneoperator.com)
- [Recycling Sorter](https://recyclingsorter.com)
- [Cable Car Driver](https://cablecardriver.com)
- [Cargo Ship Captain](https://cargoshipcaptain.com)
- [Under the Street](https://underthestreetsf.com)

## Disclaimer

This is an independent fan project. It is not affiliated with or endorsed by any of the real agencies or companies it depicts or mentions, including San Francisco's waste and recycling haulers, the Port of San Francisco, the City and County of San Francisco or the Golden Gate Bridge District. "Fogline Resource Recovery" is made up. The in-game sorting facts are paraphrased from San Francisco's public recycling guidance and may be out of date, so check your local rules.

## License

- **Code:** MIT, see [LICENSE](LICENSE).
- **Original art, audio and video** made for this game (including the poster and screenshot in `media/`): CC BY 4.0, see [LICENSE-ASSETS.md](LICENSE-ASSETS.md).
- **Third-party components** (three.js) keep their own licenses, listed in [CREDITS.md](CREDITS.md).
