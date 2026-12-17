import { readdirSync, readFileSync, existsSync } from "node:fs";
let fail = 0;
for (const id of readdirSync("skills")) {
  const p = `skills/${id}/SKILL.md`;
  if (!existsSync(p)) { console.error(`missing ${p}`); fail++; continue; }
  const text = readFileSync(p, "utf8");
  const m = text.match(/^---\nname: (.+)\ndescription: (.+)\n---/);
  if (!m) { console.error(`${p}: bad frontmatter`); fail++; continue; }
  if (m[1].trim() !== id) { console.error(`${p}: name != dir`); fail++; }
}
if (fail) process.exit(1);
console.log("skills ok");
