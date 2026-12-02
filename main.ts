// One Pound, One Perfect Banana Cake — writes the recipe to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "One Pound, One Perfect Banana Cake",
  "1 lb (454 g) each: flour, soft butter, sugar, eggs (8-9 large), very ripe bananas (peeled). Extras: 1 tsp baking powder, 1/2 tsp salt, 1 tsp vanilla.",
  "Heat oven 170°C/340°F; line a 23cm/9in tin (or two loaf tins).",
  "1. Mash bananas; whisk flour, baking powder, salt.",
  "2. Beat butter+sugar 4-5 min till pale and fluffy—this air lifts it.",
  "3. Beat eggs in one by one, 30 sec each; if curdled, add 1 tbsp flour.",
  "4. Fold in banana+vanilla, then flour in 3 lots, just till no dry streaks.",
  "5. Level in tin; bake 65-75 min till deep-gold, springy, skewer has moist crumbs, not wet batter. Cool 15 min in tin, then rack. Buttery, tender, banana-rich.",
  "Variations: 1) Brown butter + toasted walnuts. 2) Marble cocoa paste (3 tbsp cocoa, 2 tbsp milk) through half.",
  "Tips: Moist—ripe banana, stop at moist crumbs; overbaking dries. Even rise—room-temp butter/eggs; long creaming traps air. Flavour—black-speckled skins are sweeter, more aromatic; mash, don't blend.",
];

const text = lines.join("\n") + "\n";

// Gate: UTF-8 text of 1-1000 code points, not only whitespace.
const count = [...text].length;
if (count < 1 || count > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${count}`);
}
if (!text.trim()) {
  throw new Error("entry.txt must not be only whitespace");
}
// Sanity: the five-pound base and its gram equivalent must be present.
for (const required of ["1 lb (454 g) each", "flour", "butter", "sugar", "eggs", "bananas"]) {
  if (!text.includes(required)) throw new Error(`recipe is missing: ${required}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${[...text].length} characters`);
