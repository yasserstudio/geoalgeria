#!/usr/bin/env python3
"""Pull Overture Maps places that may be Algerian bank branches into overture/candidates.json.

Financial-category places (bank_or_credit_union, financial_service, atm) whose first
address says DZ, from the public S3 GeoParquet; permanently closed places are dropped.
The snapshot keeps the shape of osm/candidates.json so match-osm.mjs reads both; an
Overture record's GERS id sits in `osm_id` as "overture/<id>". wilaya_code comes from
the commune outlines via scripts/lib/build-utils.mjs.
Run with: ~/.venvs/tools/bin/python -I research/banques/collect-overture.py [release]
Needs duckdb (httpfs + spatial extensions).
"""
import datetime, json, pathlib, subprocess, sys
import duckdb

RELEASE = sys.argv[1] if len(sys.argv) > 1 else "2026-11-18.0"
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
OUT = HERE / "overture" / "candidates.json"
SRC = f"read_parquet('s3://overturemaps-us-west-2/release/{RELEASE}/theme=places/type=place/*', hive_partitioning=1)"
FIN = ("bank_or_credit_union", "financial_service", "atm")

con = duckdb.connect()
con.sql("INSTALL httpfs; LOAD httpfs; INSTALL spatial; LOAD spatial; SET s3_region='us-west-2';")
rows = con.sql(f"""
SELECT id, ST_Y(geometry) lat, ST_X(geometry) lng, confidence, names.primary name,
  map_entries(names.common) common, brand.names.primary brand, websites, addresses,
  [ {{'dataset': s.dataset, 'license': s.license, 'record_id': s.record_id, 'update_time': s.update_time}} for s in sources ] src
FROM {SRC}
WHERE bbox.xmin BETWEEN -8.7 AND 12.0 AND bbox.ymin BETWEEN 18.9 AND 37.2
  AND addresses[1].country = 'DZ' AND basic_category IN {FIN}
  AND coalesce(operating_status, '') <> 'permanently_closed'
ORDER BY id""").fetchall()

records = []
for id_, lat, lng, conf, name, common, brand, websites, addresses, src in rows:
    tags = {"name": name or "", "brand": brand or "", "website": " ".join(websites or [])}
    for e in common or []:
        tags["name:" + e["key"]] = e["value"]
    if addresses:
        tags["addr:full"] = addresses[0]["freeform"] or ""
    lat, lng = round(lat, 7), round(lng, 7)
    records.append({
        "candidate_id": f"overture-{id_}", "osm_id": f"overture/{id_}", "lat": lat, "lng": lng,
        "precision": "exact", "confidence": conf,
        "sources": [s for s in src if s["dataset"] != "Overture"],
        "tags": {k: v for k, v in tags.items() if v},
    })

# wilaya and the map-view URL are filled by Node so the commune join is the package's own.
JS = """
import { readFileSync } from "node:fs";
import { containingCommuneCode, loadCommunes } from "./scripts/lib/build-utils.mjs";
const recs = JSON.parse(readFileSync(0, "utf8"));
const by = new Map(loadCommunes().map((c) => [String(c.code_commune).padStart(4, "0"), c]));
for (const r of recs) {
  const c = containingCommuneCode(r.lat, r.lng);
  r.wilaya_code = c == null ? null : String(by.get(String(c).padStart(4, "0")).wilaya_code).padStart(2, "0");
  r.source_url = `https://explore.overturemaps.org/#18/${r.lat}/${r.lng}`;
}
process.stdout.write(JSON.stringify(recs));
"""
records = json.loads(subprocess.run(["node", "--input-type=module", "-e", JS], cwd=ROOT,
                                    input=json.dumps(records), capture_output=True, text=True, check=True).stdout)
OUT.parent.mkdir(exist_ok=True)
OUT.write_text(json.dumps({
    "retrieved_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "source": f"Overture Maps places {RELEASE} (CDLA-Permissive-2.0; per-record sources listed)",
    "records": records,
}, ensure_ascii=False, indent=1) + "\n")
print(len(records))
