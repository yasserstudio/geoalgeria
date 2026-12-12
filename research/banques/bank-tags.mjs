// Bank identity read off OpenStreetMap tags. Shared by match-osm.mjs and the
// banques review-evidence test, so the matcher and its proof cannot drift.
// Bank identity from OSM tags. Order matters only for readability; a tag set that
// matches two banks is dropped as ambiguous.
export const BANKS = {
  abc: /\babc\b|arab banking/i,
  agb: /\bagb\b|gulf bank|agb\.dz|بنك الخليج/i,
  albaraka: /baraka|البركة/i,
  alsalam: /al ?salam|السلام/i,
  arabbank: /arab bank\b|arabbank|البنك العربي/i,
  badr: /\bbadr\b|agriculture et (du )?d[ée]veloppement rural|الفلاحة والتنمية|التنمية الريفية|بنك بدر/i,
  bdl: /\bbdl\b|d[ée]veloppement local|التنمية المحلية/i,
  bea: /\bbea\b|ext[ée]rieure d.alg|الجزائر الخارجي/i,
  bna: /\bbna\b|banque nationale d.alg|الوطني الجزائري/i,
  bnh: /\bbnh\b|banque nationale de l.habitat|البنك الوطني للإسكان/i,
  bnpparibas: /bnp|paribas|باريبا/i,
  citibank: /citi ?bank/i,
  cnep: /\bcnep\b|caisse nationale d.[ée]pargne|الصندوق الوطني للتوفير/i,
  cpa: /\bcpa\b|cr[ée]dit populaire|القرض الشعبي|القرص الشعبي/i,
  fransabank: /fransa ?bank|فرنسبنك/i,
  hbtf: /housing bank|\bhbtf\b/i,
  hsbc: /hsbc/i,
  natixis: /natixis|ناتيكسيس/i,
  sga: /soci[ée]t[ée] g[ée]n[ée]rale|societegenerale|سوسيتيه|\bsga\b/i,
  trustbank: /trust ?bank|ترست/i,
  ziraat: /ziraat/i,
};
// Keys that carry the object's own name, read by the directorate filter.
export const NAME_KEYS = ["name", "name:fr", "name:en", "name:ar", "official_name"];
export const TAGKEYS = ["brand", "operator", "name", "name:fr", "name:en", "name:ar", "official_name", "official_name:fr", "website", "email"];
export function bankOf(tags) {
  const text = TAGKEYS.map((k) => tags[k] || "").join(" | ");
  const hits = Object.keys(BANKS).filter((b) => BANKS[b].test(text));
  return hits.length === 1 ? hits[0] : null;
}
