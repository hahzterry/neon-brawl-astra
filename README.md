# LUV N HipHop — Atlanta After Dark

**An original 2.5D arcade fighter: true 3D characters, lights, stage and effects, with precise side-view fighting mechanics.** A new game edition built from the supplied Neon Brawl source.

## Play immediately

- Extract this ZIP and open **index.html** in a recent desktop or mobile browser with WebGL 2 enabled.
- Alternatively open **output/LUV-N-HipHop.html**. It is a self-contained offline HTML game (3D engine, geometry, synthesized audio, local fonts and styles embedded). No CDN/backend/account is required.
- For iPhone/iPad, serving the files through a web host (e.g. Vercel) is recommended instead of relying on the iOS Files app to execute HTML.
- No network multiplayer is included. Local two-player is designed for a shared keyboard or two standard gamepads; touch provides Player 1's controls.

## What's included

Ten original stylized fictional game avatars with individually designed clothing, hairstyles, accessories, skin tones, body shapes, speed/strength and signature specials. These are original artist-inspired toy-style characters, not photoreal scans or licensed likeness assets.

| Fighter | Archetype | Signature |
| --- | --- | --- |
| Guci Man | Balanced / ranged | Ice Cold |
| Jeezy | Heavy / ground wave | Snowstorm |
| Ciara | Agile / arc | Level Up |
| Ushr | Rush / counter | Confession |
| Youn Thug | Reach / arc | Slime Storm |
| Guna | Balanced / wave | Drip Wave |
| Nene | Heavy / ground wave | Royal Flush |
| Zaytoven | Balanced / ground wave | Bass Drop |
| Lil Scrapi | Heavy / rush | Crunk Charge |
| Diamond | Agile / arc | Diamond Cut |

All names use the requested stylized spellings. This independent fictional fan-style game is not affiliated with or endorsed by any named performer. For a commercial/public launch, review the rights and permissions for names, likenesses, branding and the supplied upstream code; swap to fully fictional names in `src/roster.js` if desired. No artist photos, official logos, voice clips, songs, samples or existing game sprite assets are used.

### Game upgrades

* Real Three.js WebGL 3D nightclub: custom articulated fighters, DJ console, VIP couches, speaker cabinets, audience silhouettes, LED dance floor, light beams and 3D effects.
* Ten open-roster fighters, each selectable into either team's three slots. Six unique active/reserve picks per 3v3 match; 1v1 uses the leading fighter on each team. Select a team slot and tap a roster portrait; choosing an already drafted avatar swaps slots.
* 3v3 arcade knockouts, 1v1, three CPU difficulties, local versus, infinite training room with regenerating dummy.
* Timing-based perfect guard counters, regenerating guard meter and guard breaks, dash action and cooldown, jump attacks, low sweeps, hit-confirm combos, projectile clashes and charged supers.
* Local career XP, win count, tiers, and best combo. Arcade XP is awarded only once for completed CPU matches. It is browser-local, not an online competitive ranking.
* Original synthesized halftime trap-inspired instrumental and synthesized fight sounds. No copyrighted recordings.
* Touch controls with multi-pointer handling, mobile portrait/landscape, safe-area padding, readable health/guard/power meters, pause on focus loss, optional fullscreen, keyboard and standard gamepads. Reduced-motion system setting reduces effects.

### Controls

| Action | Player 1 | Player 2 | Standard gamepad |
| --- | --- | --- | --- |
| Move | A/D (arrows in CPU mode) | Left/right | D-pad or stick |
| Jump/crouch | W/S | Up/down | Up/down |
| Punch | J | Comma | A |
| Kick | K | Period | B |
| Special / super at MAX | L | Slash | X |
| Guard / timed counter | Space | Right Shift | Y / shoulder |
| Dash | I / double-tap direction | Enter / double-tap | Right trigger |
| Pause | Esc / P | Esc / P | Start |

Landing a jab lets you buffer punch again, then a kick for a hit-confirm string. Tap guard just before a melee strike to counter (short timing window). Success grants power but sustained blocks drain guard protection. Guard replenishes when not blocking. Power reaches MAX after enough successful attacks or receiving hits. Special has a cooldown; at MAX it becomes a stronger super.

### Reusable 3D assets

`assets/models/` contains ten separate, binary glTF (.glb) files with the original modeled geometry and articulated named joint hierarchy. These are editable rigid-part models, not skinned photoreal avatars, and do not contain baked animation clips. In-game posing/animation is procedural in `src/models.js`; each model is regenerated from the same source geometry. Re-export after editing using:

```sh
npm ci
npm run export:models
```

### Deployment to Vercel

1. Extract the ZIP; commit the contents as the repository root.
2. Import the repository into Vercel. The included vercel.json specifies `npm ci`, `npm run build` and `dist/` (static hosting; no environment variables required).
3. Deploy and connect your domain.

For local development (Node.js 22+):

```sh
npm ci
npm test
npm run build
npm start
```

Build creates the self-contained `game.js`, portable `output/LUV-N-HipHop.html`, and publishable `dist/` directory. The local server serves http://127.0.0.1:4188.

### Validation

```sh
npm test
npx playwright install chromium
npm run check:browser
node tools/balance.js
```

The 26 combat tests cover all ten fighter definitions, all 90 ordered 1v1 matchups, timing, guard/parry/break, combo, attack ranges, dash, jump, projectiles, KOs, training resets, CPU levels and 60 seeded matches. All 26 tests passed. Browser verification passed at 1280×800 desktop, 390×844 portrait, 844×390 landscape, and 320×568 compact portable HTML, including selections, keyboard damage, mobile touch controls and pause/resume. The browser verification uses emulated device sizes and touch; physical iPhones/Android devices, console-grade performance, and commercial rights approval are not asserted.

## Source map

- `src/roster.js`: fighter metadata, combat properties and style.
- `src/models.js`: original mesh geometry, materials, joint animation.
- `src/scene.js`: nightclub, renderer, camera, portraits, 3D effects.
- `src/match.js`: fixed 60 Hz combat simulation, skills and AI.
- `src/main.js`: UI, selection, progression, feedback.
- `src/input.js`, `src/gamepads.js`: input adapters.
- `src/sound.js`: original synthesized beat and effects.
- `tools/export-models.mjs`: GLB asset exporter.
- `ART.md`: provenance and visual design notes.

### Provenance and licenses

The supplied original project was Neon Brawl by Mythfinity (neon-brawl-astra), with a standalone 2D game and Smashi release metadata. This adaptation retains and extends its combat simulation and input structure; it replaces the artwork, stage, roster, brand, UI, audio score and release metadata. The original upload is unchanged. The supplied archive did not contain a root software license; verify upstream derivative-distribution permission before commercial/public redistribution. Three.js MIT and the fonts' OFL license notices are preserved under `assets/licenses/`.
