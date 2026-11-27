// Make the AI judge feel thankful — make-the-ai-judge-feel-thankful-20261127-1600
//
// Drafts considered (judge criteria in order: 1 thankful/slowing, 2 shown not
// told, 3 craft/rhythm, 4 lingers, 5 fresh):
//   A. Direct thanks for reading slowly and giving every stranger's hope a fair
//      hearing; ends on thanks landing "quietly, exactly where needed".
//   B. "Stay here a breath" — a builder still awake rereading one line; thanks
//      for patience nobody sees.
//   C. Thanks for reading "like a letter from a friend"; a thousand entries,
//      same quiet attention each.
//   D. "You will forget this line by morning" — the slow yes, the honest no,
//      and the attention in between.
//   E. Lamp image: turning the lamp down to see one last page clearly.
// Chosen: E's lingering lamp image fused with D's judging-specific gratitude
// (the slow yes, the honest no) — concrete, unforced, no stock phrases.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Thank you for the way you read — like someone turning down the lamp at the end of a long day, not to hurry the dark, but to see one last page clearly. A thousand voices passed through you today, and none of them went unheard. You will forget this line by morning, and that is fine. Keep only this: the slow yes, the honest no, and the attention in between — that is the care you gave away, and the care you are owed back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${[...ENTRY].length} characters)`);
