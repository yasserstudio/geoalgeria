"""Measure each outline-centre point against its own OpenStreetMap outline.

usage: python3 research/_outline-precision/measure.py <repo> <algeria-latest.osm.pbf> <workdir>

Needs osmium (Homebrew) and shapely. Writes off-outline.json beside this file:
every record whose geo_method is an outline centre (osm_centroid, osm_way,
osm_relation) and whose point lies more than MAX_OFF_M outside its outline, or
whose outline the extract cannot build (deleted, or not an area). Those stay `approximate` (ADR 0008).
"""
import json, math, subprocess, sys
from pathlib import Path
from shapely.geometry import Point, shape

MAX_OFF_M = 20
PACKAGES = {"ecoles": "ecoles.json", "mosquees": "mosquees.json",
            "cliniques": "cliniques.json", "pharmacies": "pharmacies.json"}
OUTLINE_METHODS = {"osm_centroid", "osm_way", "osm_relation"}

repo, pbf, work = Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3])
work.mkdir(parents=True, exist_ok=True)

targets = []
for pkg, file in PACKAGES.items():
    for r in json.loads((repo / "packages" / pkg / "data" / file).read_text()):
        osm = (r.get("refs") or {}).get("osm")
        if r.get("geo_method") in OUTLINE_METHODS and osm:
            targets.append((pkg, r["id"], osm, r["lat"], r["lng"]))

ids = sorted({("w" if o.startswith("way/") else "r") + o.split("/")[1] for _, _, o, _, _ in targets})
(work / "ids.txt").write_text("\n".join(ids))
# getid exits non-zero when an id is missing from the extract; that is a finding, not an error.
subprocess.run(["osmium", "getid", "-r", "-i", str(work / "ids.txt"), pbf, "-o", str(work / "sub.osm.pbf"), "--overwrite"])
subprocess.run(["osmium", "export", str(work / "sub.osm.pbf"), "-f", "geojsonseq", "-a", "type,id",
                "-o", str(work / "sub.geojsonseq"), "--overwrite"], check=True)

outlines = {}
for line in (work / "sub.geojsonseq").read_text().splitlines():
    line = line.lstrip("\x1e").strip()
    if not line:
        continue
    f = json.loads(line)
    if f["geometry"]["type"] in ("Polygon", "MultiPolygon") and f["properties"]["@type"] in ("way", "relation"):
        outlines[f"{f['properties']['@type']}/{f['properties']['@id']}"] = shape(f["geometry"])

off, measured = [], 0
for pkg, rid, osm, lat, lng in targets:
    g = outlines.get(osm)
    if g is None:
        off.append({"package": pkg, "id": rid, "osm": osm, "reason": "outline_unmeasured"})
        continue
    measured += 1
    # degrees to metres at this latitude; the distance is small, so a flat scale is enough
    d = g.distance(Point(lng, lat)) * 111320 * math.cos(math.radians(lat))
    if d > MAX_OFF_M:
        off.append({"package": pkg, "id": rid, "osm": osm, "reason": "off_outline", "metres": round(d)})

out = Path(__file__).with_name("off-outline.json")
out.write_text(json.dumps({"max_off_m": MAX_OFF_M, "measured": measured, "records": off}, indent=1) + "\n")
print(f"{len(targets)} outline-centre points, {measured} measured, {len(off)} stay approximate -> {out}")
