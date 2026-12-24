# @geoalgeria/roads

## 1.0.0

### Major Changes

- 28706bc: New package `@geoalgeria/roads`: Algeria's 8 numbered Motorways, A1 to A102, as numbered by the Arrêté of 29 March 2022 (JORADP n° 36). Each Motorway carries its official `ref`, its names and termini in French, Arabic and English (each with a `*_source`), the wilayas it crosses, and its OpenStreetMap geometry as one MultiLineString: 1,421 km across 23 wilayas. `motorways()` returns all 8 and `motorwayByRef("A1")` finds one. Geometry is ODbL (© OpenStreetMap contributors); the numbering is credited to the Arrêté and to Algérienne des Autoroutes (ADA).
  
  It also holds 198 National roads (routes nationales) drawn from OpenStreetMap: `nationalRoads()` returns them and `nationalRoadByRef("RN 5")` finds one. 21 of them name the décret that classified them in `classified_by`. Where OpenStreetMap leaves a stretch without its number, the unnumbered main road that joins the two ends is drawn as part of the road.
  
  And it holds 10 roads under construction, nine link motorways and the first part of the 4th Algiers ring road: `roadWorks()` returns them. Each one needs both a line OpenStreetMap draws as under construction and an official source, and carries its official length, finished sections, latest progress figure and works status, each with its date. They count in neither the Motorways nor the National roads.
  
  `@geoalgeria/transport` now re-exports it as `transport.roads`.
