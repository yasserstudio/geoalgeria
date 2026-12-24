// @geoalgeria/roads: loaders for Algeria's 8 numbered motorways (Arrêté of
// 29 March 2022). `load` reaches each data file by a literal path a bundler can
// follow; a path built at runtime builds fine and then throws ENOENT (loaders.cjs, #290).
import load from "./loaders.cjs";

export const motorways = () => load("motorways.json"); // the 8 Motorways, with geometry
export const motorwayByRef = (ref) => {
  const r = String(ref).toUpperCase(); // accepts "a2" or "A2"
  return motorways().find((m) => m.ref === r) ?? null;
};
export const nationalRoads = () => load("national-roads.json"); // National roads (RN), simplified geometry
export const nationalRoadByRef = (ref) => {
  const n = String(ref).toUpperCase().replace(/^(RN|N)/, "").replace(/\s+/g, "").replace(/^0+/, ""); // "RN 5A", "rn5a", "5A"
  return nationalRoads().find((r) => r.number === n) ?? null;
};
export const roadWorks = () => load("road-works.json"); // Roads under construction, with their dated facts
export const metadata = () => load("metadata.json");

export default { motorways, motorwayByRef, nationalRoads, nationalRoadByRef, roadWorks, metadata };
