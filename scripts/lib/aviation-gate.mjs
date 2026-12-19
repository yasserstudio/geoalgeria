// Publish rules for @geoalgeria/aviation's Airlines and its route stamp, kept
// pure so the gate (validate-packages.mjs) and its fixture test read the same
// code. ADR 0009 (every Airline serving Algeria), #660, #612.

const LANGS = ["en", "fr", "ar"];
const NAME_SOURCES = new Set(["publisher", "translation"]);
const ARABIC = /[\u0600-\u06FF]/;

/**
 * Problems with the Airline collection and the Routes that name it: every
 * Airline named in three languages with each name's origin, every Route's
 * `carrier` resolving to an Airline, one Route per direction and Airline (a
 * codeshare copy is the same flight twice), and ids unique across Airlines.
 * Domestic legs (both ends Algerian) are ordinary Routes here, not an error.
 * @returns {string[]} one line per problem, empty when clean
 */
export function airlineProblems({ airlines, routes }) {
  const problems = [];
  const codes = new Set();
  for (const a of airlines) {
    if (codes.has(a.iata)) problems.push(`airline ${a.iata}: listed twice`);
    codes.add(a.iata);
    if (!/^[A-Z0-9]{2}$/.test(a.iata ?? "")) problems.push(`airline ${a.iata}: iata is not a 2-character code`);
    if (!/^[A-Z]{3}$/.test(a.icao ?? "")) problems.push(`${a.iata}: icao is not a 3-letter code`);
    if (!/^[A-Z]{2}$/.test(a.country ?? "")) problems.push(`${a.iata}: country is not an ISO 3166-1 alpha-2 code`);
    if (a.website !== null && !/^https:\/\/\S+$/.test(a.website ?? ""))
      problems.push(`${a.iata}: website is neither null nor an https url`);
    for (const l of LANGS) {
      if (!a[`name_${l}`]) problems.push(`${a.iata}: no name_${l}`);
      if (!NAME_SOURCES.has(a[`name_${l}_source`]))
        problems.push(`${a.iata}: name_${l}_source is neither publisher nor translation`);
    }
    if (a.name_ar && !ARABIC.test(a.name_ar)) problems.push(`${a.iata}: name_ar is not Arabic script`);
    if (!Array.isArray(a.sources) || a.sources.length === 0) problems.push(`${a.iata}: no sources`);
  }
  const legs = new Set();
  const ids = new Set();
  for (const r of routes) {
    if (!codes.has(r.carrier)) problems.push(`${r.id}: carrier ${r.carrier} is not an Airline`);
    const key = `${r.from}>${r.to}/${r.carrier}`;
    if (legs.has(key)) problems.push(`${key}: recorded twice for one Airline`);
    legs.add(key);
    if (ids.has(r.id)) problems.push(`id ${r.id}: shared by two Routes`);
    if (r.id !== routeId(r.from, r.to, r.carrier))
      problems.push(`id ${r.id}: should be ${routeId(r.from, r.to, r.carrier)}`);
    ids.add(r.id);
  }
  return problems;
}

/**
 * A Route's id: `{from}-{to}` for Air Algérie, whose published ids predate other
 * Airlines, and `{from}-{to}-{carrier}` for every other Airline, so a second
 * Airline on a leg never takes or renames an existing id (ADR 0009).
 */
export function routeId(from, to, carrier) {
  const base = `${from}-${to}`.toLowerCase();
  return carrier === "AH" ? base : `${base}-${carrier.toLowerCase()}`;
}

/**
 * The route stamp may not be older than the newest dated change to the network
 * (#612): a pass that changed Routes and left the date behind is the bug this
 * catches. A change is dated either by a `verification-YYYY-MM-DD.md` note or by
 * a dated section of collection-rules.md (`## 40. ... (2026-12-11)`), which is
 * where a decision with no schedule sweep behind it is written down.
 * @param {{asOf: string, notes: string[], rules: string}} input
 *   `notes`: file names in research/_flight-routes; `rules`: collection-rules.md
 * @returns {string[]}
 */
export function routesAsOfProblems({ asOf, notes, rules = "" }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf ?? "")) return [`routes_as_of ${asOf} is not a YYYY-MM-DD date`];
  const newest = newestChange({ notes, rules });
  if (newest && asOf < newest.date) return [`routes_as_of ${asOf} is older than ${newest.where}`];
  return [];
}

/** The newest dated network change, `{date, where}`, or null. */
export function newestChange({ notes, rules = "" }) {
  const changes = [
    ...notes.flatMap((n) => {
      const date = /^verification-(\d{4}-\d{2}-\d{2})\.md$/.exec(n)?.[1];
      return date ? [{ date, where: n }] : [];
    }),
    ...rules.split("\n").flatMap((line) => {
      const m = /^## (\d+)\..*\((?:[^()]*, )?(\d{4}-\d{2}-\d{2})\)\s*$/.exec(line);
      return m ? [{ date: m[2], where: `collection-rules.md section ${m[1]}` }] : [];
    }),
  ];
  return changes.sort((a, b) => a.date.localeCompare(b.date)).at(-1) ?? null;
}

/**
 * Sites that find Routes but cannot vouch for one (collection-rules sections 5
 * and 19, #661): Wikipedia, Soar and AeroDataBox. They stay leads, in the
 * research notes or lower in `sources`; a Route's own `source` must be a page
 * that can, an Airline, airport, regulator or reported schedule.
 */
const LEAD_ONLY = ["wikipedia.org", "flysoar.ai", "aerodatabox.com", "aerodatabox.p.rapidapi.com"];

/** @returns {string[]} */
export function leadSourceProblems(routes) {
  return routes.flatMap((r) => {
    let host;
    try { host = new URL(r.source).hostname; } catch { return [`${r.id}: source ${r.source} is not a url`]; }
    const lead = LEAD_ONLY.some((d) => host === d || host.endsWith(`.${d}`));
    return lead ? [`${r.id}: source ${r.source} is a lead, not a source`] : [];
  });
}
