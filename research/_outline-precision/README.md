# Outline-centre precision (ADR 0008), 2026-12-12

Schools, mosques, clinics and pharmacies mapped in OpenStreetMap as an outline get
the outline's centre as their point. ADR 0008 labels that point `exact`, except
where it does not sit on its own outline.

`measure.py` checks each outline-centre point against its outline in a local
Geofabrik extract and writes `off-outline.json`: points more than 20 m outside
(`off_outline`, with the distance) or whose outline osmium cannot build
(`outline_unmeasured`). `apply.mjs` was the one-off relabel of the committed data;
the writers now label outline centres themselves.

```sh
curl -LO https://download.geofabrik.de/africa/algeria-latest.osm.pbf
python3 research/_outline-precision/measure.py . algeria-latest.osm.pbf /tmp/outline-work
node research/_outline-precision/apply.mjs .   # one-off, already applied
node scripts/apply-overrides.mjs ecoles mosquees cliniques
(cd packages/pharmacies && node scripts/fetch.mjs --reemit)
```

Needs osmium (Homebrew) and shapely.

| Package | Outline centres | Median outline | Stay approximate |
|---|---:|---:|---:|
| ecoles | 9,010 | 128 m | 7 (+4 rounded) |
| mosquees | 4,525 | 48 m | 133 (+1 rounded) |
| cliniques | 831 | 61 m | 1 (+1 rounded) |
| pharmacies | 303 | 30 m | 0 |

Accuracy review candidates went from 17,114 to 2,592.
