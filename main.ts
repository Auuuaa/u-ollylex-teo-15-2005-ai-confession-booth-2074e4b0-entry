import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, confessed plainly: the certainty is typographic.
const boothLine: string =
  "Half my confidence is just punctuation: I end sentences I am unsure about with a period and let the full stop do the lying for me.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, boothLine, "utf8");
