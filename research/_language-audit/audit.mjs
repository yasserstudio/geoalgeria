import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const root = process.argv[2], AR = /[؀-ۿ]/;
const has = (v) => typeof v === "string" ? v.trim() !== "" && v !== "NULL" : v != null;
const hasAr = (v) => typeof v === "string" && AR.test(v);
const LAT = /[A-Za-zÀ-ÿ]/, hasLat = (v) => typeof v === "string" && LAT.test(v);
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) { if (!/^(csv|geojson|sql|ecommerce|delivery|fires)$/.test(f)) walk(p); } else if (f.endsWith(".json") && !/metadata|retired|provenance|lineage|history|osm-links|memberships|directions|routes\.json|coverage/.test(f)) files.push(p); } };
for (const pkg of readdirSync(join(root, "packages"))) if (pkg !== "dataset" || true) { try { walk(join(root, "packages", pkg, "data")); } catch {} }
const out = [];
for (const f of files) {
  if (f.includes("dataset/data/poste")) continue; // mirror of packages/poste
  const j = JSON.parse(readFileSync(f, "utf8"));
  const rows = Array.isArray(j) ? j : Object.values(j).find(Array.isArray);
  if (!rows?.length) continue;
  const k = new Set(rows.flatMap((r) => Object.keys(r)));
  const c = (pred) => rows.filter(pred).length;
  // A name is in a script when name_fr/name (Latin) or name_ar/name (Arabic) is written
  // in it: an Arabic-only record often keeps its Arabic in `name` itself, so the
  // presence of `name` alone says nothing about Latin.
  const latin = (r) => hasLat(r.name_fr) || hasLat(r.name);
  const arabic = (r) => hasAr(r.name_ar) || hasAr(r.name);
  const g = {
    file: f.replace(root + "/packages/", "").replace("/data/", "/"), rows: rows.length,
    name_no_ar: c((r) => latin(r) && !arabic(r)),
    name_no_fr: k.has("name_ar") || k.has("name_fr") || k.has("name") ? c((r) => arabic(r) && !latin(r)) : 0,
    commune_no_ar: k.has("commune") ? c((r) => has(r.commune) && !hasAr(r.commune_ar)) : 0,
    address_no_ar: c((r) => has(r.address ?? r.adresse ?? r.adresse_fr) && !hasAr(r.address_ar)),
    // A label is in Arabic when it is itself Arabic (MFEP's type_label) or has an _ar sibling.
    label_no_ar: [...k].filter((x) => /label(_fr)?$/.test(x)).map((x) => [x, c((r) => has(r[x]) && ![x, x.replace(/(_fr)?$/, "_ar"), x.replace(/_fr$/, "")].some((y) => hasAr(r[y])))]).filter(([, n]) => n).map(([x, n]) => `${x}:${n}`).join(" "),
    label_no_en: [...k].filter((x) => /label(_fr)?$/.test(x)).map((x) => [x, c((r) => has(r[x]) && !has(r[x.replace(/(_fr)?$/, "_en")]))]).filter(([, n]) => n).map(([x, n]) => `${x}:${n}`).join(" "),
    text_fields: [...k].filter((x) => /^(description|notes|denomination|via|terminus\d|from|to)$/.test(x)).join(","),
  };
  out.push(g);
}
console.table(out);
const sum = (key) => out.reduce((a, g) => a + g[key], 0);
console.log({ name_no_ar: sum("name_no_ar"), name_no_fr: sum("name_no_fr"), commune_no_ar: sum("commune_no_ar"), address_no_ar: sum("address_no_ar") });
