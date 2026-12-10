// The casing rule for Latin names and addresses (private tracker #536, #537).
//
// Many sources publish names in ALL CAPS ("ADRAR CENTRE RUE DES MARTYRS"). Each
// package builder runs its Latin `name`, `name_fr`, `address` and `adresse_fr`
// through caseLatin as it emits the data, so every format reads like a person
// wrote it. Ported unchanged from the app's temporary display-case transform.
//
// Conservative on purpose: only words written entirely in capitals change, so a
// name the source already cased by hand ("MoKhtri", "cité Djamel") is kept, and
// Arabic or any other non-Latin script is never matched, let alone changed.
//
// Internal: exported for the GeoAlgeria builders, with no semver promise.

/**
 * Official abbreviations that stay in capitals. Tokens with no vowel (CNL, BP),
 * dotted initials (C.E.M, M.A), roman numerals and anything with a digit are kept
 * without being listed; this list holds the ones a vowel would otherwise turn into
 * a word ("Apc", "Epsp"). A wrongly lowered acronym is added here, never as a
 * per-package exception.
 */
export const LATIN_CASE_KEEP = Object.freeze([
  "AADL", "ABK", "ABP", "ADDL", "ADL", "AEH", "AEK", "AEP", "AGB", "AGF", "AJ",
  "ALEM", "ALN", "AMC", "AMG", "AMTC", "ANDI", "ANEM", "ANP", "AP", "APC",
  "APMA", "APN", "APTI", "APW", "ASL", "ATCO", "AVA", "AVM", "AWEM", "AWIT",
  "BADR", "BBA", "BDL", "BEA", "BEO", "BNA", "CAAT", "CACEG", "CADM", "CAMSP",
  "CAREX", "CASNOS", "CBA", "CCI", "CDER", "CEA", "CED", "CEFAST", "CEG", "CEJ",
  "CEM", "CEP", "CES", "CESI", "CET", "CETI", "CFE", "CFPA", "CGSA", "CHU",
  "CIA", "CIC", "CIEES", "CIM", "CIR", "CMA", "CMCI", "CMPA", "CNAC", "CNAS",
  "CNCA", "CNEG", "CNEMPN", "CNEP", "CNEPS", "CNFEPD", "CNRA", "CNRPAH",
  "COJAAL", "CPA", "CPIE", "CPPA", "CPPEHM", "CRAAG", "CREPS", "CRRPTES", "CSO",
  "CTA", "CTRI", "DAT", "DFEP", "DPA", "DPE", "DRE", "DSA", "DUPW", "EAK",
  "EBRC", "ECTI", "EFAG", "EFC", "EFCO", "EFED", "EFP", "EFPP", "EFR", "EFTPA",
  "EGAOGEP", "EGIC", "EHDEC", "EHP", "EHS", "EHU", "EIFCM", "EJAS", "EMEB",
  "ENGCB", "ENGTP", "ENNA", "ENP", "ENPI", "ENSA", "ENSET", "ENSP", "ENTP",
  "ENTV", "EO", "EPA", "EPDM", "EPE", "EPFEP", "EPFP", "EPH", "EPI", "EPIC",
  "EPITA", "EPLF", "EPRS", "EPSECG", "EPSIMA", "EPSP", "EPW", "EREPEV", "ESG",
  "ESGI", "ESMRE", "ESO", "ESP", "ESRS", "ETFP", "ETHT", "ETO", "ETRAVIA",
  "ETUL", "ETUS", "ETUSA", "ETUSTO", "EURL", "FAJ", "FOSC", "GCA", "GFA",
  "GIAP", "GMCE", "GVAPRO", "IAP", "IBM", "IBMI", "IBSA", "ICG", "ICT", "IDL",
  "IECI", "IEMA", "IEP", "IFB", "IFDP", "IFEP", "IFIG", "IFPP", "IFPS", "IFPSM",
  "IFTGC", "IFTGIE", "IGCO", "IGMO", "IGS", "IHS", "IMC", "IME", "IMGSA",
  "INCG", "IND", "INFS", "INH", "INSC", "INSFP", "INSIM", "ISEC", "ISFF",
  "ISGT", "ISILIC", "ISLM", "ISM", "ISNA", "ISTAM", "IT", "ITAD", "ITAS",
  "ITEEM", "ITFC", "ITM", "ITMA", "KPMA", "LAD", "LCI", "LPA", "LSA", "MBA",
  "MEF", "MGAPC", "MGI", "OBP", "OCT", "ODEJ", "OEA", "OEB", "OEM", "OGEBC",
  "OGX", "OMS", "ONA", "ONAAPH", "ONAB", "ONEFD", "ONF", "OPGI", "OPOW", "ORL",
  "ORVE", "OSPA", "OTA", "PELM", "PMA", "PME", "PMI", "PO", "POS", "RADP",
  "RAP", "RCU", "ROSF", "SAA", "SAFEX", "SAP", "SARL", "SAS", "SATO", "SBA",
  "SCAS", "SEAAL", "SEMEP", "SMA", "SMI", "SNTF", "SNVI", "SOC", "SPA", "TCE",
  "TDA", "TEMA", "TIC", "UDES", "UDS", "UFC", "UFD", "UMC", "UMDAS", "UNESCO",
  "UNII", "UNV", "UPS", "UPW", "URBACO", "USC", "USTHB", "USTO", "UTMB", "UV",
  "VIP", "VSA", "WTCA", "YWS", "ZHUN", "ZI",
]);

const KEEP = new Set(LATIN_CASE_KEEP);

/** French particles written in lower case inside a name, never at its start. */
const PARTICLES = new Set(["de", "du", "des", "la", "le", "les", "et", "à", "au", "aux", "en", "sur"]);

const ROMAN = /^[IVX]{1,4}$/;
const VOWEL = /[AEIOUYÀÂÄÉÈÊËÎÏÔÖÙÛÜ]/;
/** A Latin word as the rule sees it: letters, digits, apostrophes, dots, ° and hyphens. */
export const LATIN_WORD = /[\p{Script=Latin}\d'’.°-]+/gu;
const LATIN = /\p{Script=Latin}/u;

/** A word in Title case ("Cite"), the form the rule writes for an ALL CAPS word. @internal */
export function capitalize(word) {
  const lower = word.toLocaleLowerCase("fr");
  return lower.charAt(0).toLocaleUpperCase("fr") + lower.slice(1);
}

function casePart(part, first) {
  if (part.length <= 1) return part;
  if (/[\d.]/.test(part)) return part;
  // Only words written entirely in capitals change.
  if (part !== part.toLocaleUpperCase("fr")) return part;
  if (KEEP.has(part) || ROMAN.test(part) || !VOWEL.test(part)) return part;

  const elision = /^([DL])(['’])(.+)$/.exec(part);
  if (elision) {
    const [, letter, mark, rest] = elision;
    return `${first ? letter : letter.toLowerCase()}${mark}${casePart(rest, true)}`;
  }

  const lower = part.toLocaleLowerCase("fr");
  if (!first && PARTICLES.has(lower)) return lower;
  return capitalize(part);
}

/** A code of capitals joined to a number by a hyphen: a bus line ("AD-1", "AT-3"). */
const HYPHEN_CODE = /^\p{Lu}{1,4}-\d+$/u;

function caseWord(word, first) {
  if (KEEP.has(word) || HYPHEN_CODE.test(word)) return word;
  return word
    .split("-")
    .map((part, i) => casePart(part, first && i === 0))
    .join("-");
}

/** Each Latin word of `value` with its cased form, in order. */
function words(value) {
  const out = [];
  let first = true;
  for (const match of value.matchAll(LATIN_WORD)) {
    const word = match[0];
    out.push({ index: match.index, from: word, to: caseWord(word, first) });
    if (LATIN.test(word)) first = false;
  }
  return out;
}

/**
 * The Latin name or address as it should read: ALL CAPS words written with a leading capital, acronyms
 * and particles handled, every other character (Arabic included) exactly as the
 * source wrote it.
 * @internal
 */
export function caseLatin(value) {
  let out = "";
  let at = 0;
  for (const { index, from, to } of words(value)) {
    out += value.slice(at, index) + to;
    at = index + from.length;
  }
  return out + value.slice(at);
}

/**
 * The words caseLatin changes in `value`, in order, as `{ from, to }`: what the
 * casing guard reports and what a package review lists.
 * @internal
 */
export function caseLatinChanges(value) {
  return words(value)
    .filter(({ from, to }) => from !== to)
    .map(({ from, to }) => ({ from, to }));
}
