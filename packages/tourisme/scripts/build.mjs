#!/usr/bin/env node
// Re-emit @geoalgeria/tourisme (the five layer files, their CSV/GeoJSON mirrors and
// the canonical metadata.json) from its own committed records.
//
// WHY A BUILD SCRIPT AT ALL. This package has never had a generator: the 2026-06-21
// OpenStreetMap/Wikidata/ASAL pull that produced it was not kept, so the committed
// records ARE the source. They are already v2, so they pass straight through the
// shared writer with no map; it owns the id sort, the published-name dash folding,
// the shared-point demotion, the CSV/GeoJSON mirrors and the derived metadata, and
// it applies quality/overrides/tourisme.json on every emit. A second run is a no-op.
//
// It is offline by construction (it reads `data/`, never the network), and it is the
// place a record exclusion has to live so that a future refresh keeps it out instead
// of re-publishing it.
//
// CASING. Latin names and addresses are cased (shared caseRecord, #536, #544) as
// the committed rows are read, before the exclusions, the writer and its review
// ledger; acronyms in LATIN_CASE_KEEP and every Arabic value stay as published.
//
// Usage: node scripts/build.mjs   (or `pnpm --filter @geoalgeria/tourisme build`)

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  MIGRATIONS,
  committedDates,
  readRetiredIds,
  readRetiredMigrations,
  writePackageV2,
} from "../../../scripts/lib/v2-transforms.mjs";
import { caseRecord } from "../../../scripts/lib/casing.mjs";

const DATA = join(dirname(fileURLToPath(import.meta.url)), "..", "data");
const read = (file) => JSON.parse(readFileSync(join(DATA, file), "utf-8"));

/**
 * Military and police places this package does not publish, keyed by the OpenStreetMap
 * element each record was read from, per layer file.
 *
 * Owner decision of 2026-10-29: no military location anywhere in the project, extended
 * on 2026-11-17 to every police place, Gendarmerie and DGSN alike (private tracker #603). Current
 * military and gendarmerie facilities (hotels, messes, clubs, housing, commands, bases,
 * barracks and brigades in use) leave the data and their ids retire; a record that only
 * MENTIONS a military place stays, and colonial-era military heritage stays as heritage.
 * Kept for that reason: `historic-4` (the former French army camp at Ténès),
 * `historic-707` (Bastion 18), `historic-252` (Caserne Bab Lakouas), `historic-818`
 * (الثكنة القديمة, the old barracks), `historic-1015` and `historic-1016` (two French
 * colonial watchtowers, ruins), `historic-737` and `historic-738` (the CIEES launch
 * pads of the French test range used from 1952 to 1967) and `attraction-906` (the
 * Army Museum, a museum).
 * `lodging-1528` (قاعدة الحياة) stays too: a "base de vie" is a worker camp, not a
 * military base.
 *
 * Keyed on the upstream element rather than the published id on purpose: the id is this
 * package's own join key and a refreshed pull would mint a new one, so only the element
 * key keeps the place out of a rebuild.
 */
const EXCLUDED_OSM = {
  // Military (2026-10-29): 11 military hotels, an army rest centre, the national army
  // club, one military housing block and one military residential quarter, all still
  // in service. Police places follow under their own comment.
  "lodging.json": new Set([
    "5548912955", // lodging-1028  السكن العسكري (Mascara)
    "5053631921", // lodging-1097  hotel militaire (Ouargla)
    "5287149225", // lodging-1113  حي عسكري (Oran)
    "385262966", // lodging-1154  Hotel Militaire (Oran)
    "297172601", // lodging-1155  Hotel Militaire d'Oran
    "5275908521", // lodging-1544  فندق عسكري / Hotel Militaire (Djanet)
    "358446102", // lodging-1561  Hotel militaire (Barika)
    "273531613", // lodging-251   Hotel Militaire 3e RM (Bechar)
    "6178091787", // lodging-286   Hotel Militaire Blida
    "43582543", // lodging-48    Hotel Militaire (Laghouat)
    "3235962", // lodging-605   Hotel Militaire (Alger)
    "254894521", // lodging-721   Hotel militaire (Djelfa)
    "3183735023", // lodging-973   Hotel militaire (Constantine)
    "353023053", // lodging-1236  Centre de repos de l'armee nationale (Boumerdes)
    "354061670", // lodging-532   Cercle National de l'Armee (Alger)
    // Police (2026-11-17, #603): seven police hotels, hostels and rest centres and
    // one police housing block.
    "268611588", // lodging-137   CRF Police Nationale (Bejaia)
    "5593343523", // lodging-775   نزل الشرطة (Setif)
    "1211969680", // lodging-859   Hôtel de la Mutuelle Générale de Police (Skikda)
    "6073008898", // lodging-893   Cité police (Annaba), police housing
    "5787060240", // lodging-1163  Hôtel de police Denoun (Oran)
    "7620733385", // lodging-1197  فندق ومحطة الشرطة (Oran)
    "368243973", // lodging-1237  Centre de repos de la DGSN Boumerdès
    "1443679111", // lodging-1328  مرقد الشرطة (El Oued)
  ]),
  // A naval command, a gendarmerie brigade and a named army base, none of them
  // historic, that the historic layer had picked up from upstream tagging.
  "historic.json": new Set([
    "4571831389", // historic-396  cite militaire chelghoum (Mila), military housing
    "155362197", // historic-251  Commandement des Forces Navales (Alger)
    "1329600495", // historic-267  Gendarmerie de Oued Athmania (Mila)
    "10136173319", // historic-385  قاعدة الشهيد هداد (Tindouf)
    // Military (2026-12-12, #603 audit): a fort inside the naval base in service.
    "9248254171", // historic-376  قلعة المرسى الكبير (Oran)
  ]),
  // Three gendarmerie nationale units upstream had tagged as an artwork and two
  // viewpoints.
  "attractions.json": new Set([
    "5321704521", // attraction-136   groupement gendarmerie nationale (Annaba)
    "4695836089", // attraction-1193  brigade de gendarmerie (El Oued)
    "4574486989", // attraction-1212  gendarmerie nationale (Touggourt)
    // Police (2026-11-17, #603): a judicial police brigade tagged as an artwork.
    "13943030202", // attraction-124   Bmpj (Skikda)
    // Military (2026-12-12, #603 audit): a 3rd Military Region facility in service,
    // tagged as a theme park.
    "272972080", // attraction-1032  CLF 3°RM (Bechar)
  ]),
};

/**
 * OpenStreetMap points this package does not publish because their name is not a name,
 * keyed by element, per layer file. Each one carries only `tourism` and a `name` that is
 * an inventory code ("112PA123456,87,IN,INV") or a bare number ("213406"), sometimes
 * copied into `name:ar`, with no other tag to name the place from. Twenty sit in Algiers
 * (wilaya 16) and two in Boumerdès (35). Decided 2026-12-10: they leave and their ids
 * retire, as a removal, not a merge. test/tourisme-quality.test.mjs keeps any such name
 * out after a refresh.
 *
 * Eight more left on 2026-12-12 (private tracker #589), each with no other tag to name it
 * from: three palm plots in Ouargla (30) numbered "2-10" to "2-12" and described only as
 * "palms", a hotel in Mostaganem (27) named "2015", and four housing estates tagged as
 * sights: "435 logts" and "Cité 96 logts" in Algiers (16), "Cite 800 log chahmi" in
 * Annaba (23), and a "logement lpp" building site in Ouargla (30).
 *
 * Nineteen more left the same day (private tracker #600), named only by a block, plot or
 * survey label with no other tag: seven artworks "A1" to "B2" in Annaba (23), five points
 * "CS1" to "Cs8" in Illizi (33), apartments "D1" to "D3", a chalet "F29" and a guest house
 * "A13" in Algiers (16), a chalet "C5" in Oran (31) and a monument "HR001" in Laghouat (03).
 * Eight of them were already deleted or stripped of tags upstream. Three artworks in
 * Algiers (16) named only by a housing block followed (private tracker #602): "ilot 661",
 * "Îlot 661" and "Îlot 616".
 *
 * Seventeen more left on 2026-12-19 (private tracker #608) after a check of each element
 * on the OSM API: their name names no place. Keyboard noise or fragments ("Hffvh", "Ne",
 * "So", "Car m", "M RET", "Cette 1850 HMD", "Dr."), a museum named after its own e-mail
 * address ("venec"), notes to self ("Rdv p1" to "Rdv p3", "beaux-parents"), and names that
 * read as something other than the tag: a control post as a viewpoint ("P_Contrôle"), a
 * tax office and a slaughterhouse as lodging ("Les impos", "Battoir"), a company as a
 * castle ("EPW-EREPEV") and a former anti-aircraft regiment ("ex 410 raa"). "Le Conjadeur" in Jijel, a bronze statue
 * of a fisherman from 1888, is a real place and stays.
 */
const EXCLUDED_UNNAMED_OSM = {
  "lodging.json": new Set([
    "6544598490", // lodging-465     113PA223569,848,EX,INV
    "4470352991", // lodging-994     2015
    "8618828617", // lodging-471     D1
    "8618828518", // lodging-472     D2
    "8618828517", // lodging-473     D3
    "6517191885", // lodging-490     F29
    "5993215086", // lodging-492     A13
    "1177511831", // lodging-1107    C5
    "6084409285", // lodging-1057    Rdv p1
    "6084409286", // lodging-1058    Rdv p2
    "6084406386", // lodging-1059    Rdv p3
    "8732270235", // lodging-1064    beaux-parents
    "4637156108", // lodging-1368    Dr.
    "4689298289", // lodging-1598    Battoir
    "4876205424", // lodging-422     Les impos
  ]),
  "attractions.json": new Set([
    "6722818451", // attraction-39   112PA123456,87,IN,INV
    "5024894921", // attraction-40   116pa466551
    "7215855485", // attraction-41   118PA611425
    "5146032721", // attraction-170  112pa341234,654
    "5146032821", // attraction-171  114pa876544,7777
    "5162614231", // attraction-42   213406
    "5162577040", // attraction-43   214145
    "5162577042", // attraction-44   216484
    "6241211788", // attraction-45   225618
    "6241211785", // attraction-46   231660
    "5493747021", // attraction-47   3
    "6241211787", // attraction-49   619553
    "5537786922", // attraction-50   666666
    "6241211789", // attraction-51   772864
    "6241211786", // attraction-52   854469
    "6241182286", // attraction-53   861710
    "5162577039", // attraction-54   922383
    "5024236723", // attraction-55   934532
    "5024147321", // attraction-56   937605
    "5024236722", // attraction-57   937606
    "6241211685", // attraction-58   971310
    "6069128686", // attraction-48   435 logts
    "6062724103", // attraction-72   Cité 96 logts
    "5720117522", // attraction-509  2-10
    "5720151322", // attraction-510  2-11
    "5722419223", // attraction-511  2-12
    "5619253722", // attraction-152  logement lpp -chantier-
    "4602427597", // attraction-475  Cite 800 log chahmi
    "9716395717", // attraction-128  A1
    "9716607717", // attraction-129  A1
    "9716607917", // attraction-130  A2
    "9716608017", // attraction-131  A3
    "9716608117", // attraction-132  A4
    "9716608317", // attraction-133  B1
    "9716608417", // attraction-134  B2
    "6313089287", // attraction-563  CS1
    "6313089585", // attraction-164  CS2
    "6313089587", // attraction-165  CS5
    "6313089288", // attraction-166  CS7
    "6313089686", // attraction-167  Cs8
    "6127222785", // attraction-99   ilot 661
    "6062724102", // attraction-100  Îlot 661
    "6874188286", // attraction-101  Îlot 616
    "6631348486", // attraction-1174 Cette 1850 HMD
    "9126420428", // attraction-1177 M RET
    "4382563398", // attraction-1188 P_Contrôle
    "5146032621", // attraction-172  Hffvh
    "4574487091", // attraction-386  Ne
    "4515093190", // attraction-478  Car m
    "8392890017", // attraction-827  So
    "12319417201", // attraction-928 venec
  ]),
  "historic.json": new Set([
    "1145621674", // historic-715    HR001
    "5359519922", // historic-391    EPW-EREPEV
    "3248877431", // historic-744    ex 410 raa
  ]),
};

/**
 * Wikidata records that duplicate a place this package already ships from
 * OpenStreetMap, keyed by the Wikidata item, per layer file, with the record that
 * carries the place. Owner decision of 2026-10-29: the duplicate leaves and its id
 * retires with a forward to the OSM record, so an old key still finds the place.
 * The five national parks each came in twice, once as an OSM boundary (with a
 * measured point) and once as a Wikidata item (with a rounded point 0.7 to 7.7 km
 * from the boundary's centre).
 */
const MERGED_WIKIDATA = {
  "parks.json": {
    Q2664184: "park-2", // Belezma National Park -> Parc National de Belezma
    Q2664193: "park-7", // Gouraya National Park -> Parc national de Gouraya
    Q2671600: "park-3", // Chrea National Park -> Parc National de Chréa
    Q2580089: "park-6", // Djurdjura National Park -> Parc National du Djurdjura
    Q650992: "park-1", // El Kala National Park -> Parc National d'El Kala
  },
};

/** A website tagged without a scheme ("www.abc-hotel.net") gets `http://`, or a client
 *  reads it as a relative link (private tracker #679). */
const withScheme = (row) =>
  row.website && !/^https?:\/\//i.test(row.website) ? { ...row, website: `http://${row.website}` } : row;

const cfg = MIGRATIONS.tourisme;
const oldMeta = read("metadata.json");
const retiredIds = readRetiredIds(DATA);
const retiredMigrations = readRetiredMigrations(DATA);

let dropped = 0;
const files = cfg.files.map(({ file }) => {
  const excluded = new Set([...(EXCLUDED_OSM[file] ?? []), ...(EXCLUDED_UNNAMED_OSM[file] ?? [])]);
  const merged = MERGED_WIKIDATA[file] ?? {};
  const all = read(file).map((r) => withScheme(caseRecord(r, "tourisme")));
  const byId = new Map(all.map((row) => [row.id, row]));
  const rows = all.filter((row) => {
    const into = merged[row.refs?.wikidata ?? ""];
    // The twin gains the same Wikidata item below, so it must not merge into itself.
    if (into && into !== row.id) {
      const twin = byId.get(into);
      if (!twin?.refs?.osm) throw new Error(`tourisme: ${row.id} merges into ${into}, which is not an OSM record of ${file}`);
      // The twin carries what the duplicate brought and it lacked: its Wikidata
      // item and its French and Arabic names. Nothing the twin has is replaced.
      twin.refs = { ...twin.refs, wikidata: twin.refs.wikidata ?? row.refs.wikidata };
      for (const key of ["name_fr", "name_ar"]) twin[key] = twin[key] ?? row[key] ?? null;
      retiredIds.add(String(row.id));
      retiredMigrations[row.id] = {
        merged_into: into,
        osm: [String(twin.refs.osm)],
        note: `Merged into ${into}. Wikidata ${row.refs.wikidata} and OpenStreetMap element ${twin.refs.osm} are the same national park; the OpenStreetMap record carries the measured point.`,
      };
      dropped += 1;
      return false;
    }
    if (!excluded.has(String(row.refs?.osm ?? ""))) return true;
    // A published id is a join key: it is reserved for good and never reused, and
    // carries no forward because the place was removed, not merged (RELEASING.md,
    // "Retiring a published id").
    retiredIds.add(String(row.id));
    dropped += 1;
    return false;
  });
  return { file, rows };
});

const { updated, retrieved } = committedDates(DATA);
const { metadata } = writePackageV2({
  pkg: "tourisme",
  dir: DATA,
  files,
  meta: cfg.meta,
  updated,
  retrieved,
  oldMeta,
  retiredIds,
  retiredMigrations,
});

console.log(
  `tourisme: ${metadata.record_count} records` +
    (dropped ? `, ${dropped} excluded this run` : "") +
    `, ${retiredIds.size} id(s) retired -> v2`,
);
