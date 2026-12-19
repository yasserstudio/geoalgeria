// OSM objects that are military or police facilities (Owner decisions of
// 2026-10-29 and 2026-11-17: no military or police location anywhere in the
// project). Each one is described in packages/cliniques/scripts/fetch.mjs.
// Shared so that no package publishes them and none borrows their point:
// @geoalgeria/cliniques excludes them as records, @geoalgeria/sante never
// matches an establishment onto them (private tracker #626).
// A Map, not a Set: cliniques logs and its README count each exclusion by reason.
export const SECURITY_OSM_IDS = new Map([
  ["way/186937625", "military"],
  ["way/272971869", "military"],
  ["way/724673804", "military"],
  ["way/245965240", "military"],
  ["way/550314465", "police"],
  ["node/13338617305", "police"],
  ["way/264325095", "police"],
  ["way/266335603", "police"],
  ["way/354705492", "police"],
  ["node/7817989485", "police"],
  ["node/4715920794", "police"],
  ["way/428954277", "police"],
  ["node/3334397403", "police"],
  ["way/263638052", "police"],
]);
