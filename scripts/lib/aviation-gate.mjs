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
    ids.add(r.id);
  }
  return problems;
}

/**
 * The route stamp may not be older than the newest verification note behind
 * the data (#612): a pass that changed Routes and left the date behind is the
 * bug this catches. `notes` are file names in research/_flight-routes.
 * @returns {string[]}
 */
export function routesAsOfProblems({ asOf, notes }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf ?? "")) return [`routes_as_of ${asOf} is not a YYYY-MM-DD date`];
  const newest = newestVerification(notes);
  if (newest && asOf < newest) return [`routes_as_of ${asOf} is older than verification-${newest}.md`];
  return [];
}

/** Date of the newest `verification-YYYY-MM-DD.md` note, or null. */
export function newestVerification(notes) {
  const dates = notes
    .map((n) => /^verification-(\d{4}-\d{2}-\d{2})\.md$/.exec(n)?.[1])
    .filter(Boolean)
    .sort();
  return dates.at(-1) ?? null;
}
