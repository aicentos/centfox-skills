import { readdirSync, readFileSync, existsSync } from "node:fs";
let fail = 0;
const ids = readdirSync("skills", { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort();
for (const id of ids) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || id.length > 64) { console.error(`${id}: bad kebab-case id`); fail++; }
  const p = `skills/${id}/SKILL.md`;
  if (!existsSync(p)) { console.error(`missing ${p}`); fail++; continue; }
  const text = readFileSync(p, "utf8");
  const m = text.match(/^---\nname: (.+)\ndescription: (.+)\n---/);
  if (!m) { console.error(`${p}: bad frontmatter`); fail++; continue; }
  if (m[1].trim() !== id) { console.error(`${p}: name != dir`); fail++; }
  if (m[2].trim().length < 40) { console.error(`${p}: description too short to trigger reliably`); fail++; }
  if (text.split("---").slice(2).join("---").trim().length < 200) { console.error(`${p}: body too thin`); fail++; }
  const a = `skills/${id}/ability.json`;
  if (!existsSync(a)) { console.error(`missing ${a}`); fail++; }
  else { const ab = JSON.parse(readFileSync(a, "utf8"));
    if (ab.schemaVersion !== 1 || ab.type !== "skill" || ab.slug !== id || !/^\d+\.\d+\.\d+$/.test(ab.version ?? "")) { console.error(`${a}: bad ability metadata`); fail++; } }
}
const catalog = JSON.parse(readFileSync("catalog.json", "utf8")).skills.map(s => s.id).sort();
if (JSON.stringify(catalog) !== JSON.stringify(ids)) { console.error("catalog.json out of sync with skills/"); fail++; }
if (fail) process.exit(1);
console.log(`skills ok (${ids.length})`);
