// The casing rule for Latin names and addresses (private tracker #536, #537).
//
// Many sources publish names in ALL CAPS ("ADRAR CENTRE RUE DES MARTYRS"). Each
// package builder runs its Latin `name`, `name_fr`, `address` and `adresse_fr`
// through caseLatin as it emits the data, so every format reads like a person
// wrote it. Ported from the app's temporary display-case transform, then refined in
// #586: a keep-list word after the article El/Al is a name ("Hai El Badr"), any
// one-letter elision other than French d'/l' cases the word after it ("E'Chahid",
// "M'Sila"), a word glued to a number is cased ("119Logements"), "CH-" reads
// "Ch-", and a French ordinal is written joined to its number ("1 ER" to "1er").
// The ordinal takes the French abbreviation (Académie française, Imprimerie
// nationale): "1ER" reads "1er", "1ERE" "1re", "4EME" "4e". Before a month it is a
// date, always "1er" ("01 ERE NOVEMBRE" reads "1er Novembre").
//
// Conservative on purpose: only words written entirely in capitals change, so a
// name the source already cased by hand ("MoKhtri", "cité Djamel") is kept, and
// Arabic or any other non-Latin script is never matched, let alone changed. The
// ordinal is the one change beyond case: it drops the space in "1 ER" and writes
// the suffix as its abbreviation.
//
// Internal: exported for the GeoAlgeria builders, with no semver promise.

/**
 * Official abbreviations that stay in capitals. Tokens with no vowel (CNL, BP),
 * dotted initials (C.E.M, M.A), roman numerals and anything with a digit are kept
 * without being listed; this list holds the ones a vowel would otherwise turn into
 * a word ("Apc", "Epsp"). A wrongly lowered acronym is added here. The one
 * exception is a word that is an acronym in one package and a word in another
 * ("EP" is a primary school in ecoles, "épouse" in mobilis): it is passed as
 * `keep` by that package's builder, from one declared table (PACKAGE_CASE_KEEP in
 * the repository's scripts/lib/casing.mjs), never patched in place.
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
  "ENGCB", "ENGTP", "ENIEM", "ENNA", "ENP", "ENPI", "ENSA", "ENSET", "ENSP", "ENTP",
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

/** The Arabic article: a keep-list word right after it is a name ("Hai El BADR" is حي البدر), not an acronym. */
const ARTICLE = /^(el|al)$/i;
// French ordinal suffixes, joined ("1ER") or spaced ("1 ER") after their number.
const ORDINAL_SUFFIX = "ERE|ER|EME|EM|ÈRE|ÈME";
const ORDINAL = new RegExp(`^(\\d+)(${ORDINAL_SUFFIX})$`);
const SPACED_ORDINAL = new RegExp(`^(${ORDINAL_SUFFIX})$`);
/**
 * An ordinal as its French abbreviation. Only 1 takes "er" or "re" ("1ERE" is "1re",
 * "1EME" the masculine default "1er"); every other number takes "e" ("4EME", "2ER").
 */
function ordinalAbbreviation(number, suffix) {
  if (Number(number) !== 1) return `${number}e`;
  return `${number}${/^[EÈ]RE$/.test(suffix) ? "re" : "er"}`;
}
/** French month names, unaccented and lower case, with the misspellings sources use ("Novambre", "Nouvembre"). */
const MONTH = /^(janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre|novambre|nouvembre)$/;
/** Whether the word after `end` in `value` is a month: "1ERE NOVEMBRE" is a date, not a first place. */
function beforeMonth(value, end) {
  const next = /^\s+(\p{L}+)/u.exec(value.slice(end));
  return next !== null && MONTH.test(next[1].normalize("NFD").replace(/\p{M}/gu, "").toLowerCase());
}
/** An ordinal as it should read: the first of a month is always "1er", its leading zero dropped ("01 ERE NOVEMBRE"). */
const ordinalAt = (value, end, number, suffix) =>
  Number(number) === 1 && beforeMonth(value, end) ? "1er" : ordinalAbbreviation(number, suffix);
/** A letter run glued to a number is cased only from this length: shorter runs are codes ("SEC48", "ESO001016"). */
const GLUED_MIN = 4;

function casePart(part, first, afterArticle, keep) {
  if (part.length <= 1) return part;
  if (part.includes(".")) return part;
  // Only words written entirely in capitals change.
  if (part !== part.toLocaleUpperCase("fr")) return part;
  if (/\d/.test(part)) return caseGlued(part, keep);
  if ((keep.has(part) && !afterArticle) || ROMAN.test(part) || !VOWEL.test(part)) return part;

  const elision = /^(\p{Lu})(['’])(.+)$/u.exec(part);
  if (elision) {
    const [, letter, mark, rest] = elision;
    // French d'/l' keep an acronym after them ("l'APC"); any other letter is an
    // Arabic article or particle before a name ("M'ZI", "E'CHAHID"), cased as a word.
    const french = letter === "D" || letter === "L";
    return `${french && !first ? letter.toLowerCase() : letter}${mark}${casePart(rest, true, !french, keep)}`;
  }

  const lower = part.toLocaleLowerCase("fr");
  if (!first && PARTICLES.has(lower)) return lower;
  return capitalize(part);
}

/** A word glued to a number: an ordinal suffix is abbreviated ("1er", "4e"), a long enough letter run is cased ("119Logements"). */
function caseGlued(part, keep) {
  const ordinal = ORDINAL.exec(part);
  if (ordinal) return ordinalAbbreviation(ordinal[1], ordinal[2]);
  return part.replace(/\p{Lu}+/gu, (run) => (run.length >= GLUED_MIN ? casePart(run, true, false, keep) : run));
}

/** A code of capitals joined to a number by a hyphen: a bus line ("AD-1", "AT-3"). */
const HYPHEN_CODE = /^\p{Lu}{1,4}-\d+$/u;

function caseWord(word, first, afterArticle, keep) {
  if ((keep.has(word) && !afterArticle) || HYPHEN_CODE.test(word)) return word;
  const parts = word.split("-");
  return parts
    .map((part, i) => {
      // "CH-" abbreviates chahid (martyr) before a name: "Rue CH-ZEROUAL" reads "Rue Ch-Zeroual".
      if (part === "CH" && i < parts.length - 1) return "Ch";
      return casePart(part, first && i === 0, i === 0 ? afterArticle : ARTICLE.test(parts[i - 1]), keep);
    })
    .join("-");
}

/** Each Latin word of `value` with its cased form, in order. */
function words(value, extraKeep) {
  const keep = extraKeep?.length ? new Set([...KEEP, ...extraKeep]) : KEEP;
  const out = [];
  let first = true;
  for (const match of value.matchAll(LATIN_WORD)) {
    const word = match[0];
    const prev = out.at(-1);
    const spaced = prev !== undefined && /^\s+$/.test(value.slice(prev.index + prev.from.length, match.index));
    // "1 ER NOVEMBRE": the ordinal joins its number, "1er"; "4 EME" reads "4e".
    if (spaced && /^\d+$/.test(prev.from) && SPACED_ORDINAL.test(word)) {
      out.pop();
      const from = value.slice(prev.index, match.index + word.length);
      out.push({ index: prev.index, from, to: ordinalAt(value, match.index + word.length, prev.from, word) });
      continue;
    }
    const glued = ORDINAL.exec(word);
    if (glued) {
      out.push({ index: match.index, from: word, to: ordinalAt(value, match.index + word.length, glued[1], glued[2]) });
      first = false;
      continue;
    }
    const afterArticle = spaced && ARTICLE.test(prev.from);
    out.push({ index: match.index, from: word, to: caseWord(word, first, afterArticle, keep) });
    if (LATIN.test(word)) first = false;
  }
  return out;
}

/**
 * The Latin name or address as it should read: ALL CAPS words written with a leading capital, acronyms
 * and particles handled, every other character (Arabic included) exactly as the
 * source wrote it. `keep` adds acronyms to LATIN_CASE_KEEP for this call.
 * @param {string} value
 * @param {readonly string[]} [keep]
 * @internal
 */
export function caseLatin(value, keep) {
  let out = "";
  let at = 0;
  for (const { index, from, to } of words(value, keep)) {
    out += value.slice(at, index) + to;
    at = index + from.length;
  }
  return out + value.slice(at);
}

/**
 * The words caseLatin changes in `value`, in order, as `{ from, to }`: what the
 * casing guard reports and what a package review lists.
 * @param {string} value
 * @param {readonly string[]} [keep]
 * @internal
 */
export function caseLatinChanges(value, keep) {
  return words(value, keep)
    .filter(({ from, to }) => from !== to)
    .map(({ from, to }) => ({ from, to }));
}
