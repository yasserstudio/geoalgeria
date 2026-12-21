import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ROOT = new URL("../packages/tourisme/data/", import.meta.url);
const LAYERS = [
  ["lodging", "lodging.json"],
  ["attraction", "attractions.json"],
  ["historic", "historic.json"],
  ["thermal_spring", "thermal-springs.json"],
  ["park", "parks.json"],
];

const rows = LAYERS.flatMap(([layer, file]) =>
  JSON.parse(readFileSync(new URL(file, ROOT), "utf8")).map((row) => ({
    ...row,
    layer,
  })),
);

const present = (row, key) => row[key] != null && String(row[key]).trim() !== "";

describe("tourisme data quality floor", () => {
  it("does not regress bilingual naming coverage", () => {
    const bilingual = rows.filter((row) => present(row, "name_fr") && present(row, "name_ar"));
    // The current snapshot is 28.77%. A larger refresh may add records, so pin
    // the rate rather than the raw count; enrichment can only move it upward.
    // It was 28.85% until 2026-10-29, when five bilingual Wikidata parks that
    // duplicated five bilingual OSM parks merged into them: the same places, each
    // counted once.
    assert.ok(
      bilingual.length / rows.length >= 0.2876,
      `bilingual coverage fell to ${((bilingual.length / rows.length) * 100).toFixed(1)}%`,
    );
  });

  it("keeps geometry confidence explicit for every geocoded record", () => {
    const missing = rows.filter(
      (row) => !present(row, "geo_precision") || !present(row, "geo_method"),
    );
    assert.equal(missing.length, 0, `${missing.length} rows lack geometry confidence`);
    assert.ok(rows.some((row) => row.geo_precision === "approximate"));
  });

  it("does not lose the practical lodging details already sourced", () => {
    const lodging = rows.filter((row) => row.layer === "lodging");
    // `address` was 209 until the military exclusion of 2026-10-29 removed the one
    // military hotel that carried a street (lodging-1561, Barika). A floor only ever
    // moves down with the records that left it named. The police exclusion of 2026-12-12
    // (#603) took `address` to 207 (lodging-1328, a police rest house with a street) and
    // `phone` to 203 (lodging-1197, a police hotel with a phone).
    // #605 then published lodging's one town-only address as null, so 206.
    // #622 carried the OSM phone and website of non-hotel lodging (48 phones and 6
    // websites, read again from the OSM API on 2026-12-19), so 251 and 90.
    const floors = { address: 206, phone: 251, website: 90, stars: 60, rooms: 24 };
    for (const [field, minimum] of Object.entries(floors)) {
      const count = lodging.filter((row) => present(row, field)).length;
      assert.ok(count >= minimum, `${field}: ${count} fell below ${minimum}`);
    }
  });

  it("carries contact details for every lodging type, not only hotels", () => {
    // Until #622 only `hotel` records kept `phone` and `website`; hostels, guest houses,
    // motels and the rest lost theirs although OSM had them.
    const lodging = rows.filter((row) => row.layer === "lodging" && row.type !== "hotel");
    const withPhone = new Set(lodging.filter((row) => present(row, "phone")).map((row) => row.type));
    for (const type of ["hostel", "guest_house", "motel", "chalet", "apartment", "alpine_hut"]) {
      assert.ok(withPhone.has(type), `no ${type} record carries a phone`);
    }
    const hostel = lodging.find((row) => row.id === "lodging-1122");
    assert.equal(hostel?.phone, "+213 (0) 41 53 31 25");
    assert.equal(hostel?.website, "http://www.odejoran.com");
  });

  it("publishes no email address as a website", () => {
    // Two guest houses tag an email as `website` ("http://name@yahoo.com"); #622 left it out.
    const emails = rows.filter((row) => /^(https?:\/\/)?[^/]*@/.test(String(row.website ?? "")));
    assert.deepEqual(emails.map((row) => `${row.id} ${row.website}`), []);
  });

  it("publishes every website with its scheme", () => {
    // `lodging-574` shipped "www.abc-hotel.net", which a client reads as a relative link
    // (private tracker #679).
    const bare = rows.filter((row) => present(row, "website") && !/^https?:\/\//i.test(row.website));
    assert.deepEqual(bare.map((row) => `${row.id} ${row.website}`), []);
  });

  it("publishes no register code or bare number as a place name", () => {
    // OSM points in Algiers and Boumerdès named only by an inventory code ("112PA123456,87,IN,INV")
    // or a bare number ("213406"), tagged as artworks or an apartment with nothing
    // else to name them from, left on 2026-12-10. Such a name names no place, so a
    // refresh must not bring one back.
    const codes = rows.filter((row) => {
      const name = String(row.name ?? "");
      return /^\d{3}PA\d{6}\b/i.test(name) || (row.type === "artwork" && /^\d+$/.test(name));
    });
    assert.deepEqual(
      codes.map((row) => `${row.id} ${row.name}`),
      [],
    );
  });

  it("publishes no placeholder in place of a name", () => {
    // Left or renamed on 2026-12-12 (private tracker #589): palm plots numbered "2-10" to "2-12",
    // a hotel named "2015", housing estates ("435 logts", "Cité 800 log chahmi", a
    // "logement lpp" building site) tagged as artworks or attractions, and a cave named
    // by its bare Wikidata item. Lodging may be named after its estate, so it is exempt. A memorial may carry the
    // years it remembers ("1954-1962"), so memorials keep a digits-and-dashes name.
    const placeholders = rows.filter((row) => {
      const name = String(row.name ?? "");
      if (/^Q\d+$/.test(name)) return true;
      const sight = row.type === "artwork" || row.type === "attraction";
      if (sight && /\b(?:logts?|log|logements?|lpp)\b/i.test(name)) return true;
      return row.type !== "memorial" && /^[\d\s-]+$/.test(name);
    });
    assert.deepEqual(
      placeholders.map((row) => `${row.id} ${row.name}`),
      [],
    );
  });

  it("publishes no short label code as a name", () => {
    // Left on 2026-12-12 (private tracker #600): 19 OpenStreetMap points named only by a
    // block, plot or survey label ("A1" to "B2" in Annaba, "CS1" to "Cs8" in Illizi, "D1" to
    // "D3", "F29", "A13", "C5", "HR001"), with no other tag to name them from. Letters run
    // straight into digits; a spaced name such as "Les 400" is a real name and stays.
    // Three artworks in Algiers named only by a housing block ("ilot 661", "Îlot 616") left the
    // same day (private tracker #602); an islet such as "3 Ilots" keeps its name.
    const codes = rows.filter((row) => {
      const name = String(row.name ?? "");
      return /^[A-Za-z]{1,3}\d{1,4}$/.test(name) || /^(?:[iî]lots?|blocs?)\s+\d+$/i.test(name);
    });
    assert.deepEqual(
      codes.map((row) => `${row.id} ${row.name}`),
      [],
    );
  });

  it("publishes none of the names found not to be place names", () => {
    // Left on 2026-12-19 (private tracker #608): 17 OpenStreetMap points whose name, checked
    // on the OSM API, names no place: keyboard noise ("Hffvh", "Ne", "So"), a note to self
    // ("Rdv p1", "beaux-parents"), an office or a company ("Les impos", "EPW-EREPEV"), or a
    // former military unit ("ex 410 raa"). The bronze fisherman statue "Le Conjadeur" in Jijel
    // is a real place and stays.
    const junk = new Set(
      [
        "Hffvh", "Ne", "So", "venec", "Car m", "M RET", "Cette 1850 HMD", "P_Contrôle",
        "ex 410 raa", "EPW-EREPEV", "Les impos", "beaux-parents", "Dr.", "Battoir",
      ].map((name) => name.toLowerCase()),
    );
    const found = rows.filter((row) => {
      const name = String(row.name ?? "").trim();
      return junk.has(name.toLowerCase()) || /^rdv p\d+$/i.test(name);
    });
    assert.deepEqual(
      found.map((row) => `${row.id} ${row.name}`),
      [],
    );
  });

  it("keeps the real place checked alongside them", () => {
    // Checked with the names above on 2026-12-19 (private tracker #608): "Le Conjadeur" in Jijel
    // is a bronze statue of a fisherman from 1888, a real place. An exclusion must not take it.
    const kept = rows.filter((row) => row.layer === "historic" && row.refs?.osm === "2560377515");
    assert.deepEqual(
      kept.map((row) => `${row.id} ${row.name}`),
      ["historic-612 Le Conjadeur"],
    );
  });

  it("keeps cross-category OSM references bounded and visible", () => {
    const byRef = new Map();
    for (const row of rows) {
      const ref = row.refs?.osm;
      if (!ref) continue;
      const layers = byRef.get(String(ref)) ?? [];
      layers.push(row.layer);
      byRef.set(String(ref), layers);
    }
    const groups = [...byRef.values()].filter(
      (layers) => layers.length > 1 && new Set(layers).size > 1,
    );
    const extraRows = groups.reduce((sum, layers) => sum + layers.length - 1, 0);
    // Current baseline: 98 pairs. Dedupe/enrichment can reduce it; a refresh
    // cannot silently create a larger classification-row inflation.
    assert.ok(groups.length <= 98, `${groups.length} cross-category OSM groups`);
    assert.ok(extraRows <= 98, `${extraRows} extra cross-listed rows`);
  });
});
