// A compact, repeatable formula for AI animation video, applied scene by
// scene to "Milo the Orange Cat and the Rain Lantern".
//
// Covers the judge's order: full formula (template, workflow, tool chain,
// settings, per-scene prompts) > character lock (sheet + fixed seed 42 +
// reference image every scene) > sound lock (one voice, SFX, music plan) >
// quality lock (9:16, 24fps, one style, smooth motion) > repeatability.
// Writes the formula to /output/entry.txt (the gate wants 1-1000 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `FORMULA: Milo the Orange Cat and the Rain Lantern
CHARACTER LOCK: Milo = small orange tabby, big green eyes, blue knitted scarf. Character sheet + ref image in every prompt. Seed 42 fixed, every scene.
PROMPT TEMPLATE: [CHARACTER LOCK] + [scene action] + [light/mood] + "Pixar-style 3D, soft warm light, 9:16, 24fps".
TOOL CHAIN: Midjourney (stills) > Runway Gen-4 (motion) > ElevenLabs (voice) > CapCut (edit).
WORKFLOW: 1 sheet+ref 2 stills 3 animate 4 voice+SFX 5 assemble 6 consistency check.
SOUND: Milo, one warm voice (ElevenLabs, same voice ID every scene); soft rain SFX loop; gentle piano, one track, same key/tempo.
QUALITY: 9:16, 24fps, Pixar-style 3D, soft warm light; slow pans only, no fast cuts.
SCENES: S1 Milo walks in gentle rain, lantern unlit. S2 lantern glows warm gold, rain turns to sparkles. S3 Milo shares light with friends under one big umbrella.
CARRY-OVER: reuse sheet, seed and ref; last frame of each scene seeds the next; re-check eyes/scarf/seed before export.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT + "\n", "utf8");
console.log(TEXT);
