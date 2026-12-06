---
"geoalgeria": minor
"@geoalgeria/schema": patch
---

Wilaya boundaries now follow commune boundaries exactly. Both wilaya files are built from the commune outlines: each wilaya is the union of its own communes, so a wilaya boundary is the commune boundaries on either side of it, and neighbouring wilayas share one line and never overlap.

- `data/geojson/commune-boundaries.geojson` (and the per-wilaya files in `data/geojson/commune-boundaries/`) is now one cleaned coverage: neighbouring communes share their boundary vertex for vertex, no two communes overlap (the worst pair overlapped by 1.03 km2 before), and no commune gains a detached fragment: a commune has more than one part only where OpenStreetMap draws one.
- `data/geojson/wilaya-boundaries-detailed.geojson` is the exact union, 69 features, 7 of them `MultiPolygon` for coastal islands. Use it to find which wilaya a point is in.
- `data/geojson/wilaya-boundaries.geojson` keeps its role as the light file for national maps, now simplified at 800 m as one network with coordinates at 4 decimals (it was the OpenStreetMap `admin_level=4` outline at 3 decimals). It still has 69 features, 68 `Polygon` and 1 `MultiPolygon` for Alger.

The two earlier hand corrections (El Aricha out of Tlemcen, and the three communes moved to Touggourt and Ghardaïa) are now kept by construction, because commune membership draws the line. Against the old outline, measured as area on the sphere: in the detailed file Alger, the coarsest coast before, loses 11 km2 (1.4%) and every other wilaya moves by under 0.7%; in the display file Boumerdès loses 12 km2 (0.83%), Alger 6 km2 (0.76%), and every other wilaya moves by under 0.5%.

`@geoalgeria/schema`'s point-in-wilaya check should be given the detailed file. Against it, every one of the 1,541 commune centres lies inside its own wilaya, and every capital lies inside its wilaya in both files. The burned-area totals in `data/fires/burned-area.json` move by one 21 ha cell in 20 wilaya-months along a boundary, where a cell's centre changed sides.

Source: OpenStreetMap `admin_level=8` relations (ODbL 1.0, © OpenStreetMap contributors), Overpass `timestamp_osm_base` 2026-09-29T13:04:54Z, cleaned and dissolved with mapshaper 0.8.18.
