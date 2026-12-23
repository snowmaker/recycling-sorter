# Recycling Sorter (PRESORT): the real prompt history

These are the actual instructions we gave Astra 6.3 (Persistent mode, OpenAI Codex harness), in order. Text is verbatim except where marked ⟦edit: …⟧, which covers local file paths, our build tooling, a private preview link, cost-tracking notes, our private render machines and the real hauler's name and reference files. Astra's own replies, code and screenshots are not shown here. The result of all these turns is this repository.

**One difference from the live game:** the public code here uses a made-up hauler, Fogline Resource Recovery, with its own simple logo, in place of the real San Francisco hauler named in turns 2 and 5.

**Before turn 1, a prototype and a look.** Jared's AI assistant first built a quick plain-Three.js prototype with Jared over a few rounds. It started as chutes for the things that don't belong, went through a redesign so that nothing has to be memorized, and ended with five big material carts (Cans, Plastic, Paper, Trash, Batteries). It then mocked up six visual treatments, and Jared picked Pixar-style 3D. Four AI concept-art sheets (gameplay frame, characters, props, environment) became the style target. Astra got the prototype as `refs/prototype/` and the concept art as `refs/style/`.

**One build, many playtests.** This game had a single Astra build. "The client" in later turns is Jared, relayed by Jared's AI assistant. Ops-only turns are left out: two relaunches after infrastructure errors that re-sent turns 2 and 3 (the first with a status recap; it also asked to finish the flick aim-assist, a mode turn 5 later removed) and one "you were interrupted, continue" message.

Standing instructions file (AGENTS.md), read by Astra on every turn:

> # AGENTS.md: PRESORT
> You are building a beautiful real-time 3D browser game (Three.js) at web/index.html (≤ 15 MB at ship time; JS modules are fine). Start from refs/prototype (working, tested). The spec is BRIEF.md. The look is refs/style/gameplay.png.
> 
> Rules:
> 1. After EVERY significant change: serve the build and screenshot it ⟦edit: local server/screenshot script paths, port and headless-browser flags removed⟧ (headless rendering is slow, so pause the render loop and render on demand for stills). OPEN and CRITIQUE the screenshots side by side with refs/style/gameplay.png. List 3 concrete visual flaws and fix the worst one before adding features.
> 2. Expose window.__state(), __sim(sec) (fixed-step update without render), __render(), __setCam({pos,look}), __cams (incl. gameplay and trailer-opening), __spawn(type,x), __sort(itemId,bin), __fps, __tris.
> 3. NOTHING TO MEMORIZE is the core product requirement: a first-time player must never need to read instructions. Keep the v3b teaching system working at all times.
> 4. Never gross: blue-bin recyclables only. Clean, dry; no food, liquids, stains, grime, pests, medical or hygiene items.
> 5. No real company logos (no ⟦edit: real hauler name⟧ logo; a generic recycling symbol is fine). Present day. No runtime network requests.
> 6. ⟦edit: cost-tracking rule removed⟧
> 7. ⟦edit: notes about our shared build machine removed⟧ Don't touch any directory outside this world dir.

---

## Turn 1: the brief (Dec 21)
> # PRESORT: Astra build brief
> 
> **One line:** A cozy, Pixar-style 3D sorting game set on a hand-sort line at a San Francisco recycling plant on the waterfront. Drag what comes down the belt into the right bin. It's realistic, never gross, and needs zero instructions.
> 
> **Working prototype (the gameplay spec):** `refs/prototype/` (Three.js, tested). ⟦edit: private preview link removed⟧
> The prototype's mechanics are final. Your job is to make it *look and feel* like a Pixar short you can play. Match its rules exactly unless this brief says otherwise.
> 
> **Style references:** `refs/style/gameplay.png` (the target gameplay frame; match this), `refs/style/characters.png` (Lupe and Marco), `refs/style/items.png` (props), `refs/style/environment.png` (world and trailer mood). AI concept art: copy the look, but ignore its text glitches. On the props sheet the "Weird finds" group belongs in TRASH.
> 
> ---
> 
> ## 1. Technical constraints
> - Runs in the browser: Three.js (WebGL2), one `index.html` plus JS modules, with no server.
> - Build every model, texture and sound in code (procedural geometry, canvas textures, WebAudio). Use the reference images only for style, never ship them as assets.
> - 60 fps on a 2022 MacBook Air, and playable (30 fps or better) on a recent iPhone. Mouse and touch drag both work.
> - Total download under 15 MB, and first interactive frame in under 3 s.
> 
> ## 2. The scene (fixed camera, gameplay view)
> - First-person view, standing at a sorting station looking across a black rubber conveyor belt that runs left to right.
> - **Foreground:** five big, deep, open-top carts in a row, labeled with words plus a picture icon:
>   **CANS** (soda, seltzer, beer) · **PLASTIC** (bottles, jugs, tubs) · **PAPER** (and cardboard) · **TRASH** (everything else) · **BATTERIES** (never in the crusher).
>   Each cart's color: Cans silver-grey, Plastic blue, Paper yellow-kraft, Trash charcoal, Batteries red. They must feel **roomy**, mostly empty with a few items at the bottom, and they never visibly fill up.
> - **Across the belt:** two coworkers, Lupe and Marco (see §5), visible from about the waist up.
> - **Right end:** the belt runs into a "TO LANDFILL" chute with a spinning disc screen and a red beacon.
> - **Overhead:** a hanging sign reading "HAND SORT · LINE 3 / Everything goes in a bin. / Missed items go to landfill →", with five item icons.
> - **Background:** stacked, colorful compressed bales (cans, PET, cardboard). Big windows show **the Golden Gate Bridge and the SF skyline across the bay** at golden hour.
> 
> ## 3. Rules (copy the prototype exactly)
> - A shift is 105 s. The belt speeds up over the shift.
> - Drag an item into a cart, or hover over it and press 1–5.
> - Right cart: points, the item drops in with a satisfying thunk, and the cart rim flashes.
> - **Wrong cart: the item bounces back out onto the belt.** The right cart lights up, and the first few mistakes are free. Nothing is ever punished harshly.
> - Items that reach the end go to landfill and cost a few points. A missed **plastic bag, hose, hanger or string of lights** wraps around the disc screen, and three wraps stop the line for 3 s. A missed **battery** makes sparks in the crusher and costs a big penalty.
> - **Weird finds** (bowling ball, rubber duck, $400 Wi-Fi juicer, "World's Okayest Founder" trophy, mechanical keyboard, conference lanyards) belong in TRASH. Sorting one shows a caption card and adds it to a 6-slot Finds Book.
> - Each truck route changes the mix: Mission (lots of cans), SoMa (boxes, keyboards, vapes, lanyards), Sunset (newspapers, jugs, hoses), Holiday week (boxes, lights).
> - End-of-shift card shows score, % sorted, jams, battery escapes, and the Finds Book page.
> 
> ## 4. Teaching: nothing to memorize (this is the most important requirement)
> The player must never need to read instructions. Everything is shown at the moment it's needed:
> 1. Carts start with **lids on**. Items are introduced one kind at a time: cans → plastic bottles → paper and boxes → jugs and tubs → trash → oddballs → batteries.
> 2. The first time a new kind of item appears: brief slow-motion, the right cart's lid pops off, and **Lupe points at the right cart** while a dotted arc flows from the item to the cart. Make this the hero animation.
> 3. A soft colored ring under each item, in its cart's color, fades away for good after the player sorts that kind of item correctly three times. Save progress in localStorage.
> 4. Wrong cart: the item bounces back out, Marco winces, and Lupe points again.
> 
> ## 5. Characters: they carry the emotion
> - **Lupe:** veteran sorter in her 40s with a ponytail and a calm, warm, confident manner. She's the teacher. Reactions: approving nod, point at the right bin, a little shoulder shimmy on a streak.
> - **Marco:** chattier and newer, in his late 20s, with expressive eyebrows. He's the comic relief. Reactions: wince at mistakes, an enormous double-take at weird finds (with a look to Lupe), a cheer when the line restarts after a jam.
> - Both wear white hard hats with a small recycling logo, lime hi-vis vests over navy shirts, and grey gloves. Characters keep idle sorting motions going on their side of the belt at all times.
> - Reactions should be short (under 1 s) and never block gameplay. No speech or text bubbles. Emotion is shown entirely through animation.
> - Characters are the biggest art risk. Spend iteration time here: appealing proportions, big readable eyes, and smooth blends between poses.
> 
> ## 6. Art direction: Pixar-style 3D
> - Warm golden-hour key light through the windows, soft global-illumination-style fill, gentle bloom, and a slight depth-of-field on the far background.
> - Rich, saturated, friendly palette. Items are **slightly chunky and exaggerated** so each reads at a glance (a dented can, a crinkled bag, a taped box).
> - Materials: soft-plastic carts with rounded edges, satin-metal belt frame, and a subtle rubber texture on the belt.
> - Optional camera polish: a tiny push-in on slow-motion teach moments and a small shake when the line jams.
> 
> ## 7. "Realistic but not gross" (hard rule)
> Blue-bin recyclables only: everything is clean, dry and rinsed. **Never** show food waste, liquids, stains, grime, flies, rats, or anything medical or hygiene-related. Wear appears only as dents, creases and tape. The humor comes from *weird*, never from *gross*.
> 
> ## 8. Audio (procedural WebAudio)
> Belt rumble, a clink for cans, a hollow pop for plastic, a papery thump for paper, a soft whoosh for bags, a sharp electric fizz for a battery escape, a cheerful chime on the "NEW item" teach moment, and the clunk of the line stopping and restarting. Keep the mix cozy, not industrial-harsh.
> 
> ## 9. Milestones (show me each before moving on)
> 1. Scene blockout with the final camera, carts, belt, window view and lighting. Send a still.
> 2. The full item set modeled in the target style (turntable sheet).
> 3. Gameplay ported from the prototype, with all rules working.
> 4. Lupe and Marco modeled, with idle animations.
> 5. Reaction and teaching animations wired to game events.
> 6. Audio, the end-of-shift card, the Finds Book, and a performance pass.
> 7. Hero trailer capture: 20 s of a slow push across the line, a teach moment, a bowling-ball double-take, and a pull-out to the bay at golden hour.
> 
> ## 10. Acceptance test
> A first-time player with no instructions should finish shift 1 sorting at least 80% correctly, laugh at least once, and never think "this is gross."
> 
> 
> ⟦edit: cost-metering section removed: a spending checkpoint, a per-area cost split and instructions for our cost-tracking script⟧
> 
> ## Working method
> Order: port the prototype into web/ and keep a scripted autopilot test passing (tests/autopilot.mjs: a naive bot sorts a full shift via the debug hooks) → world blockout plus the target gameplay frame (milestone 1) → items → Lupe and Marco → reactions and teaching → HUD, Finds Book, end card, mobile → audio → trailer → QA/polish.
> After each milestone, write `progress/NN-<scene>.md` (numbering from 01) with 2–3 screenshots (progress/NN-*.jpg) and one paragraph on what changed and what's next. I post these to the client.
> Follow ./AGENTS.md. When done, write `READY.md`: how to run it, test results, known issues, camera presets, and v2 ideas. Put the trailer at release/trailer.mp4 (1920×1080, ≤ 25 s) with a 6-frame contact sheet.
> 
> ## Priorities if time runs short
> 1. Gameplay frame matching refs/style/gameplay.png, with all v3b rules and the teaching system.
> 2. Lupe pointing and Marco's double-take.
> 3. Audio, then the trailer.

---

## Turn 2: first playtest, the v2 changes (Dec 21)
> STEER 01: v2 changes from the client's first real playtest (MacBook trackpad). The client says it's fun and lighthearted. These five changes are approved. Keep everything else that works.
> 
> ⟦edit: cost-tracking and spending notes removed⟧ Don't touch the trailer.
> 
> 1) LIDS OPEN. All five carts start open, with no closed lids at any point. Lupe's point-and-trail still teaches each new item kind on first encounter.
> 
> 2) BOUNCE-OUT BUG (top priority; reproduce it before fixing). The client reports that correct drops "often" bounce out. Suspects in web/game.js:
>    a) chuteAt() returns null when the release is slightly above the cart's rear rim, because the held item floats about 0.55 above the belt, so drops that look like they're over the cart are rejected. cancelHand() then flies the item back to the belt, which looks exactly like a bounce.
>    b) chuteAt() picks the nearest cart and returns null if that cart is locked, or chooses the neighbor near bin edges.
>    Fix with MAGNETIC drop zones. While dragging, the cart under the item highlights (rim glow + small lift) and that highlighted cart is exactly where a release goes. Any release over a cart's full screen column, from the belt's near edge down to the bottom of the screen, counts. The highlight follows the item's drawn position, not just the raw pointer. Use hysteresis so the highlight doesn't flicker between neighbors. A release that isn't over any cart drops the item onto the belt where it is (with a short settle), with no fly-back. Keep the red wrong-bin bounce + Marco wince ONLY for genuinely wrong carts.
>    Add a test (tests/drop-zones.mjs) that releases at a grid of points over every cart (rear rim, middle, front, near edges) and asserts zero false rejections and zero neighbor mis-hits.
> 
> 3) DEBUG + CLIP BUILD. With ?debug=1:
>    - A compact overlay log shows the last ~12 input events (pointerdown/move/up with screen coords, which item was picked, which cart was highlighted, which cart chuteAt resolved, and the outcome: sorted / wrong / dropped / returned) with timestamps.
>    - A canvas MediaRecorder rolling buffer keeps the last ~10 s.
>    - A "Save clip" button (and the B key) downloads presort-clip-<time>.webm plus presort-log-<time>.json with the full event log and game state. This is how the client will show us any remaining bounce.
>    Zero cost when debug is off.
> 
> 4) CONTROLS: three modes behind a settings toggle (gear icon on the title screen and pause menu) and ?controls=drag|flick|keys. The DEFAULT is FLICK.
>    - DRAG: today's behavior, plus the magnetic zones from (2).
>    - FLICK: press on an item and fling it toward a cart. A short flick (~20–40 px) is enough. Use release velocity + direction to pick a target cart, with aim assist that bends the throw into the best cart in that direction. A satisfying arc and landing, and a little spin. A slow release with no flick falls back to drag behavior (magnetic drop). Must work on trackpad, mouse and touch.
>    - KEYS ("expert"): a glowing PICK ZONE on the belt in front of the player. The item about to leave the zone is auto-highlighted (outline + soft spotlight). Keys 1–5 (also A S D F G) send it with a quick toss to that cart. No pointer needed. Space skips (lets it ride). Show the 1–5 key caps on the cart labels in this mode only.
>    The first shift always teaches with whatever mode is selected. In KEYS mode, Lupe's point plus the trail still show the right cart, and the key cap on that cart pulses.
> 
> 5) PACE IS FAR TOO FAST FOR HUMANS. The current spawn formula came from an untested prototype: about 1 item / 1.45 s at the start, rising to about 1 / 0.45 s. The autopilot's 133/133 is superhuman. Replace it with ADAPTIVE PACE:
>    - Start at ~1 item / 3 s (first shift) and adjust to the player's measured sort rate and accuracy over a rolling ~15 s window. Speed up gently when they're keeping up and >85% accurate. Never more than ~1 item / 1.2 s in drag mode, ~1 / 0.9 s in flick, and ~1 / 0.7 s in keys.
>    - First 30 s of a first shift: no landfill penalties.
>    - When items pile up in the pick zone (more than ~4 unsorted in reach), the belt SLOWS (a real supervisor slows the line, with a small "line slowing" cue) instead of dumping misses.
>    - Add a "human" autopilot profile to tests: 1.6 s reaction + travel per drag, 0.9 s per flick, 0.6 s per key. Assert ≥ 80% on first shift in each mode, and assert the old superhuman bot no longer defines difficulty.
> 
> 6) ⟦edit: real hauler name⟧ BRANDING ⟦edit: aside removed⟧. Use the real ⟦edit: real hauler name⟧ identity:
>    - The "R with a leaf" mark: a bold R with a blue→green gradient (approx #1E8FCB → #6CC24A) whose leg curls into a small leaf sprout. Reference: ⟦edit: logo reference image, not included in this repo⟧. Recreate it as vector/canvas in code. Next to it, a "⟦edit: real hauler name⟧" wordmark in a clean rounded sans, dark teal/green.
>    - Put it on the hard hats (small R mark), on the vests (R mark on the chest, "⟦edit: real hauler name⟧" across the back if it's ever visible), on the overhead sign ("⟦edit: real hauler name⟧ · ⟦edit: facility name⟧ · Pier 96 · Hand Sort Line 3"), on the title screen ("PRESORT" with "at ⟦edit: real hauler name⟧'s ⟦edit: facility name⟧, Pier 96, San Francisco"), and on the bales' strapping tags. Keep it tasteful, not plastered everywhere.
>    - Remove the generic recycling-symbol hard-hat logo and the "SF Recycles" sign in favor of this.
> 
> 7) END-OF-SHIFT copy: an 80–89% result should read as a pass and feel warm (e.g. "Solid shift"), not "Rough shift".
> 
> Process: reproduce (2) first and add the drop-zone test. Then implement 1→7, re-run all tests (rules, teaching, input, drop-zones, human-autopilot per mode), and take screenshots (gameplay in flick mode with the magnetic highlight, keys mode with the pick zone, the title screen with ⟦edit: real hauler name⟧ branding, the debug overlay). Write progress/09-v2.md with them. When everything passes, write V2_READY.md summarizing what changed, the test results, and how to use ?debug=1 and ?controls=. Then stop. Don't start further polish.

---

## Turn 3: the bounce-out that wasn't fixed (Dec 22)
> STEER 02: the client's real bounce-out is NOT fixed in v2. Top priority. Fix it, prove it, then stop.
> 
> Evidence (MacBook trackpad, Chrome, flick mode = default, published v2 build): work/bug-jared/jared-0m02-0m04.mp4 (screen recording of 0:01.8–0:04.4) and frames f_13..f_20.jpg (10 fps, f_16 ≈ 0:03.3).
> - f_16–f_17: the player holds a flattened shipping box over the PAPER cart. Paper is highlighted (magnetic zone active). The cursor is over the paper cart's mouth.
> - f_18 (~0.1 s later): the box is lying on the BELT directly above the paper cart. No red rim, no Marco wince, no "bounced" log, so it was not sortInto's wrong path. It went through cancelHand → state 'settle' (released over "no cart" → settle on rubber), or through pointercancel/lostpointercapture → cancelHand.
> - Context at that moment: a teaching cue was active for ANOTHER item (the "↩ Garden hose → Trash" tag, dotted trail to Trash, Lupe pointing). Score -10, 50 s left, truck 7 Sunset.
> 
> What I (Jared's AI assistant) already tried: tests/jared-bounce.mjs drives the box into the paper cart (rear/mid/front/label × 4/10/25 move steps × 0/16/60/250 ms dwell) at a 1104×657 viewport in flick mode. 48/48 sorted correctly. BUT it uses the harness's ?manual stepping (__sim), not the real rAF loop. Your drop-zones test also always dwells ~0.25 s before mouse.up. So nothing has tested a real-time loop, a release while still moving, retina deviceScaleFactor 2, or a release while another item's teach/reteach guide is active.
> 
> Do this:
> 1. Reproduce it for real. Run without ?manual (real rAF loop), deviceScaleFactor 2, viewport about 1440×860 and 1104×657. Use flick mode. Release while moving at trackpad-like speeds (pointer events every 8–16 ms, lift-off during motion). Also test with an active teach/reteach guide for a different item (e.g. a hose bounced from the wrong cart first, then drag a box into Paper while the hose cue is up). Also test frame hitches (main-thread stalls of 50–200 ms during the drag), since the real game can hitch when the teach slow-mo/Lupe point starts. Instrument pointerup: log c, grab.magnet, grab.flight, grab.throwing, hand.x/y, zones.rear/top, whether pointerup or lostpointercapture/pointercancel came first, and S.paused/S.running.
> 2. Find the root cause and fix it. Product rule, ABSOLUTE: if a cart is highlighted at the moment the player lets go, the item goes into THAT cart. The highlight is a promise. Implement it literally: on release, if the last rendered highlight (overChute as drawn on the last frame) is non-null, use it, regardless of what a recomputation at the release event says. A release over no highlight settles on the belt. Any forced cancel (pointercancel / lostpointercapture / pause) while a cart is highlighted should also sort into the highlighted cart rather than settle.
> 3. Add tests/release-promise.mjs: real-time loop, dsf 2, many randomized trackpad-like drags into every cart, including moving releases, hitches, active guides for other items, and both flick and drag modes. Assert: highlighted at release ⇒ sorted into that cart, 0 exceptions, over ≥ 500 releases. Also keep tests/jared-bounce.mjs passing.
> 4. Re-run the full suite. Write progress/10-release.md with the root cause in plain English (one paragraph the client can read), what changed, and the test numbers. Then write BOUNCE_FIXED.md (short: root cause, fix, tests) and STOP. Don't change anything else.
> ⟦edit: cost-tracking and spending line removed⟧

---

## Turn 4: the trailer brief (Dec 22, shared by the series)
PRESORT had already cut a 20-second hero trailer in turn 1 (milestone 7), on the first build. This brief reached it at midday on Dec 22, before the big v3 gameplay pass. That session was interrupted, and the brief was re-sent that evening after v3 shipped. The trailer work then ran alongside turns 6 and 7, re-framing shots as the gameplay changed, but that session was interrupted before a new cut was finished. The trailer in this repository is still the 20-second one from turn 1.

> Your gameplay run has ended. The client wants a video trailer for every game in the How the Bay Works series (howthebayworks.com). The trailer comes *after* gameplay, never instead of it.
> 
> ## Step 0: is gameplay actually done?
> Check your brief, latest steer and STATUS/READY files. If your run was cut off before your gameplay deadline with gameplay work still unfinished, finish that first: ship and snapshot the gameplay build, then come back here. Don't touch gameplay code for the trailer except to fix a real blocker bug (and re-run your QA if you do).
> 
> ## Step 1: does a current trailer already exist?
> If this project already has a trailer recorded from the **final** gameplay build (same visuals and mechanics as what ships), verify it plays, write or refresh TRAILER_READY.md and stop. If the existing trailer comes from an older build whose visuals or mechanics have changed meaningfully, re-record it on the final build, reusing your existing edit, cameras and pipeline where you can.
> 
> ## Deliverables (in `trailer/` at the project root)
> - `<slug>-trailer-1080p.mp4`: 30–60 s, 1920×1080, 30 or 60 fps, H.264 High + AAC stereo 48 kHz, about −16 LUFS integrated, `+faststart`.
> - `<slug>-trailer-clean.mp4`: the same cut without end card or title overlays. It goes into the series promo reel.
> - `poster.jpg`: one strong 1920×1080 frame.
> - `TRAILER_READY.md` at the project root: links to the files, runtime, shot list, how it was recorded and the cost.
> - A 4K master is optional. Make one only if it's cheap.
> 
> ## Creative rules
> - Use real in-engine footage from the shipped build only: no faked gameplay, no video-gen upscaling. Scripted or replayed inputs and cinematic cameras are fine.
> - Within the first 3 seconds, show the core verb (what the player physically does) and why it's hard.
> - Keep text minimal and classy. Use one or two short captions at most, in the game's own lettering. End card: the game title plus **howthebayworks.com**.
> - Sound: use the game's own sound design. If you add music, it must be classic, warm and grounded in SF history (brass, trad jazz, ragtime, period orchestral). The client dislikes modern, generic or "cheap promo" music, so no EDM or stock corporate tracks.
> - Show the real Bay Area landmarks your game already contains.
> 
> ## Compute
> ⟦edit: private GPU render box, SSH and locking instructions removed. In short, record captures on a machine with a real GPU and check proof frames before any full render.⟧
> 
> ## Done
> Finish with TRAILER_READY.md written and a short summary as your final message.

---

## Turn 5: v3, keys first, a career and 3–5× the items (Dec 22)
> STEER 03: PRESORT v3 gameplay. The client playtested v2 and approved this plan. Keep the look, the characters, the ⟦edit: real hauler name⟧ branding and the BOUNCE fix (release-promise) exactly as they are. Keep tests/release-promise.mjs and tests/jared-bounce.mjs green throughout.
> 
> Client's verdict on v2: drag = medium difficulty, but "you're barely using your brain, just dragging". Number keys = MUCH more fun and faster, but way too easy and totally undiscoverable. No sense of progression ("I was repeating the same level"). Items too repetitive ("need 3–5x as many, learning to recognize trash is the fun"). Never figured out flick.
> 
> A) ONE INPUT MODEL, KEYS FIRST
> - Remove flick and the 3-mode settings toggle. The core loop: the item about to leave the pick zone GLOWS (outline + soft spotlight), and the player chooses its cart.
>   - Desktop: keys 1–5 (also A S D F G). Space lets it ride.
>   - Touch: tap a CART to send the glowing item there (the carts are big buttons). Clicking a cart with a mouse does the same.
>   - Drag still works everywhere, always (release-promise rule unchanged), for anyone who prefers it.
> - Big, always-visible key caps 1–5 under each cart label (hidden on touch devices, where the cart itself is the button).
> - Teach the keys diegetically: after the player's 3rd drag, when an item glows, Lupe holds up N fingers toward cart N, and its key cap pulses ("press 3"). If they keep dragging, a small dismissible tip: "Faster: press 1–5". After 5 key or cart-tap sorts, stop all key tips forever (persist).
> - The highlight/key logic must be rock solid: a key press always acts on the visibly glowing item, never on a stale one.
> 
> B) CAREER: 7 SHIFTS, THEN ENDLESS
> - Seven shifts, "Week 1 · Mon" through "Week 2 · Tue" (or similar). Each is ~2 minutes and has 1–3 stars (e.g. 70/85/95% sorted, tuned so a first-timer gets 1–2 stars and stars 3 needs skill). Need ≥1 star to unlock the next shift. A shift-select board shows stars and locks. Rank title climbs: Trainee → Sorter → Senior Sorter → Line Lead (→ "Lupe's Successor" after shift 7).
> - Each shift adds new item families, belt speed and density, fewer adaptive slow-downs, and one new twist. Suggested ladder (tune it):
>   1 Mon "First day": cans, plastic bottles, paper and boxes only. Slow. Teaching.
>   2 Tue: + trash basics (bags, foam, mugs) + more variants.
>   3 Wed "Super Bowl Sunday hangover": can-heavy, first RUSH bursts.
>   4 Thu: + batteries/e-waste. LOOKALIKES begin (see C).
>   5 Fri "Move-out day in the Haight": weird-find-heavy, PILE-UPS begin.
>   6 Mon "Holiday rush": boxes, lights, wrapping paper. Fast.
>   7 Tue "Layoffs week in SoMa": keyboards, lanyards, swag, vapes, everything at full speed. Final shift with a little celebration (Lupe and Marco cheer, confetti of shredded paper, the rank-up card).
> - Endless mode unlocks after shift 7: every item, ramping speed, one life bar (5 misses), and a local high score with a shareable result card (canvas image: score, rank, best streak, ⟦edit: real hauler name⟧/Pier 96 frame).
> - Persist progress in localStorage. Allow "Reset progress" in the pause menu.
> 
> C) DIFFICULTY THAT MAKES YOU THINK (mainly for keys)
> - Speed: keys mode must get genuinely hard by shifts 5–7 (rate up to ~1 item / 0.45 s in short bursts). Drag stays humane via adaptive pace (drag-only players get more slow-down help).
> - LOOKALIKES: silver plastic bottle vs can, foil ball vs plastic bag, juice box vs chip bag, plastic toy vs electronic toy, glass jar? (no glass bin, so skip glass).
> - PILE-UPS: two items overlapping, or one half under a bag. The glow still marks which one is active.
> - RUSH bursts: ~10 s of double rate, with a "RUSH!" call-out and Marco bracing.
> - COMBO multiplier: x1 → x2 at 10 → x3 at 25 → x4 at 50. A miss resets it. Show it near the score.
> - End-of-shift card: stars, and the 3 item types you missed most (with picture + correct cart).
> 
> D) 3–5× THE ITEMS (~80 types), all clean and dry, never gross. Each needs a distinct readable silhouette and color in the Pixar prop style, plus a short name. Suggested pool (adjust for readability):
> - CANS (~12): soda, seltzer (several brands' colors), energy drink, beer tallboy, crushed can, rinsed soup can, tuna can (rinsed, no food), aerosol can (empty), aluminum pie tin, foil ball, empty paint can (small), metal jar lid.
> - PLASTIC (~15): water bottle (cap on), 2-liter soda, sports drink, shampoo bottle, detergent jug, milk jug, yogurt tub, berry clamshell, takeout container (clean), coffee-cup lid, plastic cup, plastic flowerpot, plastic toy (no electronics), plastic utensils, bucket.
> - PAPER (~15): newspaper, magazine, junk mail/envelope, cereal box, egg carton, paper bag, shoebox, shipping boxes (3 sizes), toilet-paper tube, juice box, milk carton, EMPTY PAPER COFFEE CUP, sticky-note pad, wrapping paper (non-metallic), bag of shredded paper (sealed, labeled).
> - TRASH (~15): plastic bag, chip bag (mylar), bubble wrap/film, styrofoam block, foam cup, ceramic mug, drinking glass, coat hanger, garden hose, Christmas lights, pen, sponge, rubber bands, "compostable" plastic fork, broken umbrella.
> - BATTERIES (~8; label the cart "Batteries & electronics"): AA/AAA, 9V, coin cell, power bank, disposable vape, old phone, laptop battery, electric toothbrush.
> - WEIRD FINDS (~15, all → Trash unless they contain a battery → Batteries; the find card says which and why): bowling ball, rubber duck, $400 Wi-Fi juicer, founder trophy, mechanical keyboard (→ Batteries & electronics now, since it's e-waste), lanyards, VR headset (→ electronics), playa goggles, startup swag hoodie (rolled), "Series A" pitch-deck binder (→ paper!), Segway-ish hoverboard wheel, AI-pin-style gadget (→ electronics), sourdough-starter jar? NO (food). Use your judgment, keep them funny, SF, harmless.
> - Item pools must unlock by shift, per B.
> 
> E) REAL ⟦edit: real hauler name⟧ RULES AS "DID YOU KNOW?" FACTS
> The client loves teaching real rules. The SURPRISING ones get a short fact card the first time they appear (one line, with a small ⟦edit: real hauler name⟧ leaf icon; never blocks play; dismisses itself after 3–4 s; collected in a "Facts" page next to the Finds Book). Use ONLY these vetted facts (from ⟦edit: real hauler name⟧ SF's "What Goes Where" page, saved at ⟦edit: saved copy of that web page, not included in this repo⟧):
> - Empty paper coffee cups go in recycling (Paper) in SF. Their plastic lids go in recycling too (Plastic).
> - Juice boxes, soup cartons and milk cartons are recyclable (Paper).
> - Aluminum foil and pie tins are recyclable (Cans), so ball foil up to softball size.
> - Leave caps on plastic bottles.
> - Plastic bags and film are TRASH in SF recycling because they tangle the sorting machines.
> - Chip bags (shiny mylar) are trash.
> - Styrofoam is trash, never recycling.
> - Plastic labeled "compostable" or "biodegradable" doesn't go in recycling.
> - Coat hangers don't go in recycling (they jam machines).
> - Hard plastic toys without electronics ARE recyclable. Plastic flowerpots and utensils too.
> - Ceramic mugs and drinking glasses are trash. Only glass bottles and jars are recyclable.
> - Empty, dry paint cans are recyclable metal.
> - Shredded paper: recycle it in a sealed paper bag labeled "Shredded Paper".
> - Batteries never go in any bin. SF residents put them in a clear bag on top of the black bin, with tape over lithium battery contacts.
> In game, our carts are a hand-sort line (no glass/compost carts), so only use facts that match our 5 carts. Don't invent other rules.
> 
> F) TESTS + DELIVERY
> - Update the human-autopilot to model the new input (key reaction ~0.55–0.8 s plus a recognition error rate that rises with lookalikes). Assert a first-timer gets ≥1 star on shifts 1–3, and shifts 6–7 3-star are hard (simulated skilled player ~60–80% chance).
> - Tests: key always hits the glowing item, cart-tap on touch, drag + release-promise still green, progression persistence/unlocks, every new item has art + name + correct cart + (if listed) fact, no gross items.
> - Screenshots: shift-select board, key caps under carts, Lupe's finger hint, a lookalike moment, a RUSH, an end card with stars, a fact card, Endless result card.
> - progress/11-v3.md, then V3_READY.md (what changed, test results, known issues). Then STOP.
> This pass is the biggest since launch. ⟦edit: cost-tracking and spending notes removed⟧ Don't touch the trailer.

---

## Turn 6: v3 follow-ups (Dec 22)
> STEER 04: small v3 follow-ups from the client's playtest. He confirmed the Paper bounce is FIXED; keep release-promise and every existing test green. Change only what's listed. ⟦edit: cost-tracking and spending line removed⟧
> 
> 1) CLICK SELECTS. Clicking (or tapping) an item on the belt makes it the active/glowing item, so the next 1-5 key acts on THAT item. Click-and-hold-then-drag still drags as today (release-promise unchanged). A plain click without drag must never drop/move/sort the item; it only selects. When the selected item leaves reach or is sorted, the glow returns to the automatic "next item leaving the zone" rule. Hovering does NOT change selection. Keep "a key always acts on the visibly glowing item".
> 
> 2) HEAVY-HANDED KEY TUTORIAL. The current "press 1-5, it's faster" tip is ignorable. Replace it on desktop (not touch) with a forced mini-lesson early in shift 1 (and for any player who hasn't yet completed it, persisted): the belt FREEZES (true pause, dim the scene except the glowing item and the cart row), the key cap under the correct cart pulses large, Lupe holds up the fingers, and a big centered prompt says e.g. "Press 3 to send this to Paper". Only the correct key continues (mouse/drag disabled during the freeze; wrong key = gentle shake, and the prompt stays). Repeat for 3 items using 3 different carts, then "You've got it. Keys are fastest." and resume. Short, under ~20 s total. After that, if the player drags 5 times in a row, show one non-blocking reminder. Add a test.
> 
> 3) PICK ZONE STARTS FURTHER LEFT. Items enter the belt too far from reach; the player waits. Move the pick-zone's left edge (and the auto-glow rule) leftward so an item becomes selectable soon after it appears, roughly the left third of the visible belt. Keep the drag reach consistent with it. Re-tune adaptive pace / star thresholds only if the human-autopilot shows this changes difficulty noticeably.
> 
> 4) DEBUG LEVEL SKIP. With ?debug=1: a shift picker in the debug overlay (and on the shift board) that jumps straight into any of shifts 1-7 or Endless, unlocking regardless of stars, without touching the saved progress of a normal session (or with an explicit "unlock all" + "reset" button). Also support ?shift=N&debug=1 to start directly in shift N. Keyboard: [ and ] to go to the previous/next shift.
> 
> Re-run the full suite (incl. release-promise, jared-bounce, keys, career). Screenshots: the frozen key lesson, the selected-by-click item, the new pick zone, the debug shift picker. Write progress/12-followups.md and then STEER04_READY.md (what changed + test results), then STOP.

---

## Turn 7: lookalikes, an inspection close-up and a faster first shift (Dec 23)
> STEER 05: readability of lookalikes, an inspection close-up, and a faster shift 1. Client playtest feedback (esp. on mobile): "items are too small to see the difference between subtle ones like paper vs foam cups. When items look basically identical the game seems arbitrary." Also "the first level is too easy, double the speed." Keep everything from steers 01–04 working (release-promise, keys-first, forced key lesson, click-select, debug shift picker). ⟦edit: cost-tracking and spending line removed⟧
> 
> PRINCIPLE: every sort must be decidable by LOOKING at the item at play size on a phone (390×844) and a laptop. A lookalike is allowed only if there is a consistent, learnable visual tell that is readable at that size. If the only difference is a word on a label, it's unfair: fix the art or remove the item.
> 
> 1) LOOKALIKE AUDIT FIRST (write work/lookalike-audit.md + a contact sheet image).
> Render every item type (all 86, incl. weird finds) at actual gameplay size on 390×844 and 1280×720, plus close-ups. Group items that a player could confuse ACROSS DIFFERENT CARTS (same-cart confusion doesn't matter). Pairs/groups I (Jared's AI assistant) flagged from the catalog — verify these and find others:
> - White cups: Paper coffee cup (Paper) vs Foam cup (Trash) vs Plastic cup (Plastic). The client's example.
> - Small silver discs: Coin cells (Batteries) vs Metal jar lid (Cans) vs Tuna can (Cans), and Plastic lid (Plastic) vs Metal jar lid (Cans).
> - Sticks: Disposable vape (Batteries & electronics) vs Pen (Trash).
> - "Compostable" fork (Trash) vs Plastic utensils (Plastic): label-only difference.
> - Plastic toy car (Plastic) vs Electronic toy car (Electronics): needs a visible tell (battery hatch, antenna, glowing LED, USB cable) or drop one.
> - Silver plastic bottle vs Silver can; Juice box vs Chip bag; Foil ball vs Plastic bag (the designed LOOKALIKES pairs): confirm each has a readable tell.
> - Spray bottle (Plastic) vs Empty aerosol (Cans); Dry paint can (Cans) vs Plastic bucket (Plastic); Packing foam / Takeout box / Egg carton / Clamshell whites; Milk carton/Soup carton (Paper) vs Milk jug (Plastic).
> For each group: rate readability at phone size (clear / learnable / unfair), then fix it. Exaggerate the material tell in Pixar style: kraft sleeve + printed coffee logo + paper seam on the paper cup; pebbly matte bright white, thick rolled rim and visible bead texture on foam; clear/translucent with refraction on plastic; metal = specular shine + crimped edge; battery = printed "+" and brand band; etc. Use size, color and silhouette too, not just texture, because texture vanishes on a phone. Drop or replace any item you can't make fair. Re-render the contact sheet after fixes and put before/after in the audit.
> 
> 2) INSPECTION CLOSE-UP ("loupe").
> - A close-up view of the CURRENTLY GLOWING item, rendered live (a second camera / render-to-texture, slowly turning the item, soft studio light), shown in a fixed corner panel that doesn't cover the carts or the belt's pick zone. Large on phones (it matters most there).
> - It pops up automatically (with a quick zoom-in animation) when the glowing item belongs to a lookalike group from the audit, or is a first encounter, or is a weird find. For ordinary unmistakable items it can stay small or hidden. Add an option in settings: Auto / Always / Off. Default Auto.
> - Show NO cart answer and no name in the loupe for lookalike items (the point is to look). Names may appear for first encounters as today.
> - The first time a lookalike pair appears, a 2–3 s non-blocking "Spot the difference" card shows the two items side by side in the loupe style with the tell called out ("Foam: bumpy & matte. Paper: sleeve & seam."). Collect these in the Facts page.
> - Performance: the loupe render must be cheap (small RT, only re-render when visible) and keep the main view at frame rate.
> 
> 3) SHIFT 1 TWICE AS FAST.
> The client found shift 1 too easy (he plays with keys). Double shift 1's item rate and belt speed versus the current build, and scale shifts 2–7 so the curve stays smooth and shift 7 is still hard but fair. Keep: the forced key lesson at the start of shift 1 (the belt is paused during it anyway), and the no-penalty first 30 s. Drag-only players still get adaptive slow-down help. Re-run the human-autopilot: a keys first-timer should get 1–2 stars on shift 1 (not 3 trivially), and the curve should rise across the week.
> 
> 4) VERIFICATION HYGIENE.
> Jared's AI assistant's independent re-run of v3 (⟦edit: log file path⟧, scripts/check.sh with jared-bounce drop-zones live-keys cart-tap items-v3 career offline outline release-promise) ended without an exit code: 22 passed, unknown failures, and only 14/20 release batches passed. Find out why (flaky timing on a loaded machine? real bug?), fix real bugs, make the checks deterministic, and report.
> 
> DELIVERY: re-run the full suite. Screenshots: the contact sheet before/after, the loupe on a phone and on a laptop for the cup trio, a spot-the-difference card, shift 1 at the new speed. Write progress/13-readability.md and STEER05_READY.md (audit summary table of groups → verdict → fix, what changed, test results), then STOP.

---

## Turn 8: make it work on phones (Dec 23)
This brief was shared by all six games in the series. It produced v4, the build in this repository: the same desktop game plus a touch mode (tap a cart or swipe an item toward it, tap to inspect lookalikes, portrait and landscape, and a shorter, gentler first shift on touch).

> You are resuming your own game project. Gameplay and trailer work are done or paused. This is the next job: **make this game genuinely fun on a phone.**
>
> ## Who it's for
> Very casual players who tap a link on X or howthebayworks.com from their phone and try the game for ~2 minutes. No keyboard, one or two thumbs, often one-handed, often in portrait. Jared tested on a Pixel: graphics render fine, but the controls are unusable because everything is keyboard-driven.
>
> ## The core principle (most important)
> **Adapt the gameplay to the phone; don't paste a virtual keyboard on top of desktop gameplay.** For every scene/level, ask: "what does this moment become when the input is a thumb?" It is fine — encouraged — to make a touch mode with simpler or different mechanics, fewer simultaneous controls, auto-assists (auto-steer, auto-align, snap, slow-mo, generous tolerances), a shorter first session, or a subset of levels/modes. A mobile player who has fun in 2 minutes beats a faithful port nobody can control. If a mode can't be made fun on touch, hide it on mobile and say so in a friendly way ("Advanced mode is desktop-only").
>
> ## Orientation
> **Support portrait whenever the gameplay makes it feasible** (Jared's call: portrait is what drive-by users hold). Reframe the camera / FOV / HUD for a tall screen rather than letterboxing. Use landscape only where portrait truly can't work, and then show a clean "rotate your phone" prompt. If you support both, both must be polished. Decide this per scene and record why.
>
> ## Series-wide conventions (keep the six games consistent)
> - Touch mode activates on `matchMedia('(pointer: coarse)')` / first touch event, NOT user-agent sniffing. `?touch=1` forces it on desktop, `?touch=0` forces it off.
> - **Desktop must be unchanged.** Keyboard/mouse play, existing tests and desktop look are not regressed.
> - Thumb-zone layout: primary controls bottom-left / bottom-right, ≥ 48 CSS px targets, clear of the home-indicator; respect `env(safe-area-inset-*)`.
> - Control vocabulary to reuse: virtual stick, vertical/horizontal slider or lever, hold-to-act button, tap, swipe/flick, drag-to-move, pinch to zoom, two-finger drag to orbit. Prefer direct manipulation (touch the thing) over abstract buttons.
> - On touch, **never show keyboard prompts** ("press Space", "WASD") — every tutorial/coach line must have a touch wording. Grep for key names in UI strings.
> - Kill browser gestures inside the canvas: `touch-action: none`, no pull-to-refresh, no double-tap zoom, no text selection / long-press callout; lock page scroll while playing.
> - Audio unlocks on first tap. Optional light haptics via `navigator.vibrate` (Android) for clunks/collisions.
> - Offer a fullscreen button where supported (Android); iOS Safari has no fullscreen for canvas, so design for the visible viewport (`100dvh`, handle the URL bar resizing).
> - Performance on phones: cap devicePixelRatio (≤ 2, lower if needed), a mobile quality tier (shadows/particles/draw distance), keep GPU memory modest — **iPhone Safari silently reloads the tab when WebGL memory is too high**. Handle `webglcontextlost` gracefully. First interaction within ~10 s on a phone connection; show a loading progress bar.
> - Pause on `visibilitychange`; resize/orientation changes must not break the camera or HUD.
>
> ## Testing loop (tight, local, free)
> Use Playwright device emulation (browsers already installed; use your project's existing browser wrapper, e.g. scripts/one-browser.sh, and `nice` — the host is shared). Minimum matrix:
> - **Pixel 7** (Chromium) portrait + landscape
> - **iPhone 15** (WebKit engine — this is our iOS Safari proxy; treat WebKit failures as real bugs) portrait + landscape
> - one small phone (iPhone SE / 375×667) portrait
> Use real touch input (`hasTouch`, `page.touchscreen`, CDP touch for multi-touch/drags), not mouse clicks. Write a scripted **touch-only playthrough** of the first-session experience (title → tutorial → first level/shift → completion screen) and run it on every device. Check: no console errors, all controls reachable and ≥ 48 px, nothing under notches/home bar, no keyboard prompts visible, frame time reasonable with the mobile tier.
> Emulation can't measure real phone GPU speed or feel — note anything you suspect needs a real-device check in MOBILE_READY.md. Jared's AI assistant will run real-device spot checks (Jared's Pixel + an iPhone) after you deliver.
> ⟦edit: pointer to our private GPU machines removed⟧
>
> ## Steps
> 1. **MOBILE_PLAN.md first (short):** per scene/level — orientation, the touch control scheme, and what gameplay changes for mobile (and what is hidden on mobile). Then build it.
> 2. Implement the touch mode + mobile quality tier.
> 3. Run the device matrix; iterate until the touch-only playthrough is clean on all devices and desktop tests still pass.
> 4. Package the release build the same way as your last release (same folder/zip conventions), as the next version.
>
> ## Deliverables
> - `MOBILE_READY.md` in the project root: orientation decisions, control scheme per scene, gameplay changes, devices tested + results, known issues / needs-real-device notes, path of the release build.
> - `work/mobile/sheet-<device>-<orientation>.jpg` contact sheets from the touch playthroughs.
> - `work/mobile/touch-demo.mp4` — ~20–30 s capture of touch play in portrait (or landscape if that's the decision) with visible touch indicators.
> - Do not remote-publish or touch domains; do not re-render the trailer. Jared's AI assistant reviews and publishes.
>
> ## Game-specific starting ideas from Jared's AI assistant (you know your game better — override freely)
> - **Recycling Sorter:** swipe/flick items into bins — should feel *better* than keyboard. Lookalike items need a tap-to-zoom view on small screens (Jared: paper vs foam cup was unreadable on mobile).
>
> ⟦edit: starting ideas for the other five games in the series removed⟧
