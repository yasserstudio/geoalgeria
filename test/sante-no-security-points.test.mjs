// No sante record takes its point or its OSM id from a military or police
// facility (Owner decisions of 2026-10-29 and 2026-11-17: no such location
// anywhere in the project). Sante's OSM objects only refine where a Ministry of
// Health establishment stands, so the failure this guards is a civilian
// establishment matched onto a military hospital next to it: 16-ehs-11, EHS Azur
// Plage, was published on "Centre de rééducation militaire", 4 km from Azur Plage
// (private tracker #626).

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isSecurityFacility } from "../packages/sante/scripts/fetch.mjs";
import { SECURITY_OSM_IDS } from "../scripts/lib/security-osm-ids.mjs";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));

test("a military or police facility is recognised by its name or operator", () => {
  for (const tags of [
    { amenity: "hospital", name: "Centre de rééducation militaire", "name:fr": "Hôpital Bouchawi" },
    { amenity: "hospital", name: "مستشفى عسكري" },
    { amenity: "hospital", name: "Mother and Child Military Hospital" },
    { amenity: "hospital", name: "hopital militaire regional", operator: "ANP" },
    { amenity: "hospital", operator: "Ministère de la Défense Nationale" },
    { amenity: "clinic", name: "Dispensaire de la police" },
    { amenity: "clinic", name: "مصحة مانيون للشرطة", "name:fr": "Villa Magnan" },
    { amenity: "hospital", "name:fr": "Hôpital Police", operator: "Algérie Police" },
    { amenity: "hospital", name: "X", military: "barracks" },
    // Police and army objects named without "police" or "militaire".
    { amenity: "clinic", name: "Rouchai Boualem", operator: "DGSN" },
    { amenity: "hospital", name: "Hôpital Régional de la Sûreté Nnationale", "name:ar": "المستشفى الجهوي للأمن الوطني" },
    { amenity: "hospital", name: "HMRB 3°RM" },
    { amenity: "clinic", name: "Centre Medical 3eme RM" },
    { amenity: "hospital", name: "المستشفى المركزي للجيش" },
    // The army's own health directorate is not the Ministry of Health.
    { amenity: "hospital", name: "Hôpital Régional", operator: "Direction des Services de Santé Militaire" },
  ]) assert.equal(isSecurityFacility(tags), true, JSON.stringify(tags));
});

test("an object on the shared id list is a security facility whatever its tags", () => {
  assert.equal(isSecurityFacility({ amenity: "hospital", name: "Hôpital" }, "way/245965240"), true);
  assert.equal(isSecurityFacility({ amenity: "hospital", name: "Hôpital" }, "way/347755866"), false);
});

test("a civilian facility that only mentions such a place is kept", () => {
  for (const tags of [
    { amenity: "hospital", name: "Hôpital Azur Plage" },
    { amenity: "hospital", name: "مستشفى بودانس القديم", "name:fr": "Ancien hôpital Baudens", operator: "Sonatrach" },
    { amenity: "hospital", name: "EPH Mascara", "name:ar": "مستشفى معسكر" },
    { amenity: "clinic", name: "Polyclinique", "addr:street": "Rue de la caserne" },
    // A mixed hospital, run with the Ministry of Health and open to the public.
    { amenity: "hospital", name: "Hôpital Mixte Tati-Argali", operator: "Ministère de la Santé / Ministère de la Défense Nationale" },
  ]) assert.equal(isSecurityFacility(tags), false, JSON.stringify(tags));
});

test("no sante record is placed on a military or police OSM object", () => {
  const osm = read("../sources/cliniques/osm.json");
  const elements = Array.isArray(osm) ? osm : osm.elements;
  const security = new Set(
    elements.map((e) => [`${e.type}/${e.id}`, e.tags ?? {}])
      .filter(([id, tags]) => isSecurityFacility(tags, id)).map(([id]) => id),
  );
  for (const id of SECURITY_OSM_IDS.keys()) security.add(id);
  assert.ok(security.has("way/245965240"), "the snapshot still holds the case this guards");
  const sante = read("../packages/sante/data/sante.json");
  const rows = Array.isArray(sante) ? sante : sante.records;
  const placed = rows.filter((r) => security.has(r.refs?.osm)).map((r) => `${r.id} on ${r.refs.osm}`);
  assert.deepEqual(placed, []);
});
