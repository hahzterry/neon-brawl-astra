# LUV N HipHop — art and asset direction

Original fictional stylized 3D hip-hop vinyl/toy-style fighters. All ten characters use true geometry created for this game in `src/models.js`, with custom proportions, material palettes, eyewear, jewelry and hairstyles. `assets/models/*.glb` are reusable binary glTF assets exported from the same runtime character builders; pose animation is performed procedurally in-game. Their names and broad performance personas were supplied by the user. These are not official merchandise, licensed likeness scans, or representations of real conduct.

The stage is created at runtime by `src/scene.js`: fictional Atlanta nightclub, dark plum interior, gold/champagne trim, cyan and hot-pink LED lights, speakers, DJ mixing desk, stage signage, VIP booths, silhouette crowd and animated beams. The scene uses 3D mesh rendering instead of flat stage/sprite artwork. Character portraits are generated locally from the 3D meshes at startup.

Palette: black-plum #0D0913, gold #EFBD70, pink #FF66A9, cyan #7BE6DE. Typography: Russo One and Chakra Petch (OFL). The original source fonts and notices are retained. The unused original 2D sprites, waterfront background, portraits, cover and logo have been removed from the new edition. All audio is original oscillator/noise synthesis (no sampled artists or catalog music).

Third-party engine: Three.js r187 (MIT, license in assets/licenses/three.txt). Original supplied game's source-derived control/combat code is attributed in README.md; its supplied archive did not contain a root license.
