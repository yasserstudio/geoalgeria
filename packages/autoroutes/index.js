// @geoalgeria/autoroutes: loaders for Algeria's 8 numbered motorways (Arrêté of
// 29 March 2022). `load` reaches each data file by a literal path a bundler can
// follow; a path built at runtime builds fine and then throws ENOENT (loaders.cjs, #290).
import load from "./loaders.cjs";

export const motorways = () => load("motorways.json"); // the 8 Motorways, with geometry
export const motorwayByRef = (ref) => {
  const r = String(ref).toUpperCase(); // accepts "a2" or "A2"
  return motorways().find((m) => m.ref === r) ?? null;
};
export const metadata = () => load("metadata.json");

export default { motorways, motorwayByRef, metadata };
