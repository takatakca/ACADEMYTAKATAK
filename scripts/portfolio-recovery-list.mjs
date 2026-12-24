// Offline PG16 list transformation for a separate, approved, empty recovery clone.
// The complete archive and full verification restore remain unchanged.
import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";

export function withoutPortfolioLinks(list) {
  if (typeof list !== "string" || !list || list.includes("\0") || list.includes("\uFFFD")) throw Error("invalid list");
  const lines = list.split("\n");
  const relevant = lines.map((line,i)=>({i, line:line.trim()}))
    .filter(({line})=>!line.startsWith(";") && /\bTABLE\s+(?:DATA\s+)?\S+\s+"?academy_lab_(?:revision|share)"?(?:\s|$)/.test(line));
  const found = new Map();
  for (const {line,i} of relevant) {
    const entry = /^(\d+);\s+(\d+)\s+(\d+)\s+TABLE( DATA)? public (academy_lab_revision|academy_lab_share) [a-zA-Z_][a-zA-Z_0-9]*$/.exec(line);
    if (!entry || entry[3]==="0" || entry[2] !== (entry[4] ? "0" : "1259")) throw Error("unsupported entry");
    const key = entry[5] + (entry[4] || "");
    if (found.has(key)) throw Error("duplicate entry");
    found.set(key, {i, oid:entry[3],id:entry[1]});
  }
  if (found.size !== 4 || new Set([...found.values()].map(x=>x.id)).size !== 4) throw Error("incomplete list");
  for (const name of ["academy_lab_revision","academy_lab_share"]) {
    if (found.get(name).oid !== found.get(name+" DATA").oid) throw Error("wrong table");
  }
  if (found.get("academy_lab_share").oid === found.get("academy_lab_revision").oid) throw Error("ambiguous tables");
  const omit=found.get("academy_lab_share DATA").i;
  lines[omit]=";"+lines[omit];
  return lines.join("\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const input = readFileSync(0,"utf8");
    process.stdout.write(withoutPortfolioLinks(input));
  } catch {
    console.error("Unsupported portfolio restore list. Stop and review the archive privately.");
    process.exitCode=2;
  }
}
