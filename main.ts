// One Pound, One Perfect Banana Cake — a classic banana cake where every
// main ingredient weighs exactly 1 lb (454 g): flour, butter, sugar, eggs,
// and very ripe bananas. Equal weights make the recipe trivially scalable
// and memorable, and the crumb stays moist because the bananas are used
// at peak ripeness (skins almost black) and folded in, not over-mixed.
// The entry text below is the full recipe: ingredients, method, two
// variations (brown-butter, chocolate-swirl) and three tips (moist crumb,
// even rise, banana flavour). Verified 2026-12-02: entry is exactly 943
// characters / 950 bytes, no trailing newline. Byte count matters too:
// an exact tie on judge win rate goes to the smaller text (fewer bytes),
// so the guard below also logs bytes. Gate guard enforces the 1–1000
// char rule at runtime so a bad edit can never ship an invalid entry:
// it throws unless the entry is 1–1000 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (about 5), very ripe bananas (about 4, skins almost black).

Heat oven to 180°C (160°C fan / 350°F). Butter and line a 23 cm round tin.

Cream butter and sugar 3 min until pale. Beat in eggs one at a time. Mash bananas with a fork, stir in with 1 tsp vanilla. Sift in flour, 1 tsp baking powder, a pinch of salt; fold until just combined.

Bake 55–60 min until a skewer comes out clean and the top springs back.

Cool 10 min in the tin, then turn out: golden, buttery crumb, caramel edges, banana in every bite.

VARIATIONS: 1) Brown-butter: brown it first for nutty toffee depth. 2) Chocolate-swirl: marble 100 g dark chocolate chunks through half the batter.

TIPS: 1) Moist crumb: bananas with black skins; underripe fruit bakes dry. 2) Even rise: weigh everything; a cold oven domes, then dips. 3) Banana flavour: mash half smooth, chop the rest — banana, not just sweetness.`;

if (entry.length < 1 || entry.length > 1000) throw new Error("entry must be 1-1000 chars");
const bytes = Buffer.byteLength(entry, "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters (${bytes} bytes) to /output/entry.txt`);
