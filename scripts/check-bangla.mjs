// Lists the texts used with t() or markText() that have no Bangla in src/messages/bn.js,
// and the texts in bn.js that are no longer used.
// Run it with: node scripts/check-bangla.mjs
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PROJECT_COLORS, PROJECT_ICONS } from "../src/lib/projects.js";
import bn from "../src/messages/bn.js";

const SRC = join(import.meta.dirname, "../src");

// t("..."), t('...') or markText("..."), also with the text on the next line
const CALL = /(?<![\w.])(?:t|markText)\(\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g;
const COMMENT = /\/\*[\s\S]*?\*\/|(?<!:)\/\/.*/g; // not the // of https://

// The names of the icons and colors are texts too
const used = new Set([...PROJECT_ICONS, ...Object.keys(PROJECT_COLORS)]);

for (const file of readdirSync(SRC, { recursive: true })) {
  if (!file.endsWith(".js")) continue;
  const code = readFileSync(join(SRC, file), "utf8").replace(COMMENT, "");
  for (const [, quoted] of code.matchAll(CALL)) {
    used.add(quoted.slice(1, -1).replace(/\\(.)/g, "$1"));
  }
}

// "{done} of {target}" -> "{done},{target}"
const getPlaces = (text) => [...text.matchAll(/\{\w+\}/g)].map(([place]) => place).sort().join();

const missing = [...used].filter((text) => !Object.hasOwn(bn, text));
const unused = Object.keys(bn).filter((text) => !used.has(text));
const different = Object.keys(bn).filter((text) => getPlaces(text) !== getPlaces(bn[text]));

function show(title, texts) {
  console.log(`${title}: ${texts.length}`);
  texts.forEach((text) => console.log(`  ${JSON.stringify(text)}`));
}

show("Missing in bn.js", missing);
show("No longer used", unused);
show("Not the same {values} in Bangla", different);

if (missing.length + unused.length + different.length > 0) process.exitCode = 1;
