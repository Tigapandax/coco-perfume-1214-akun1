// thinking: original inspired-by recipe from the public notes only —
// Sicilian orange + bergamot top, May rose + jasmine + lychee heart,
// patchouli + vetiver + vanilla + white musk base. Concrete drops,
// mixing order (top, heart, base), maceration, patch test, beginner
// tools. Gate: 1-800 characters, target ~650-780 for substance.
// thinking_revised: verified every public note appears exactly once in
// top/heart/base order, drop counts taper toward the base so patchouli
// cannot swamp the citrus, and safety (patch test, flames) is included
// without crowding out the method.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Inspired by Coco Mademoiselle (not a copy): in a clean 10 ml glass spray bottle, add 2 ml perfumer's alcohol (or 190-proof vodka). You need only a pipette, small funnel and a label with the date. Drop in 6 drops Sicilian orange + 4 bergamot; swirl. Add 5 drops May rose, 4 jasmine, 2 lychee fragrance oil; swirl. Add 3 drops patchouli, 2 vetiver, 2 vanilla, 3 white musk. Top up to 10 ml with alcohol, cap, shake 30 seconds. Rest in a dark cupboard 7 days, shaking daily; then chill 2 hours, filter through a coffee filter if cloudy, rebottle. Patch-test inside elbow 24h; avoid eyes, broken skin, flames. Spray wrists/neck — bright citrus first, rosy heart, soft musky base.";

if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry length ${entry.length} outside gate 1-800`);
}
const words = entry.split(/\s+/).filter(Boolean).length;
if (words < 50) throw new Error(`entry too thin: ${words} words`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${entry.length} chars, ${words} words)`);
