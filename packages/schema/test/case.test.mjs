import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { caseLatin, caseLatinChanges, LATIN_CASE_KEEP } from "../index.js";

// The app's display-case examples (geoalgeria.com apps/web/lib/display-case.test.ts),
// ported unchanged: the rule moves to the source without changing behaviour.
describe("caseLatin", () => {
  it("title-cases ALL CAPS words", () => {
    assert.equal(caseLatin("ADRAR CENTRE RUE DES MARTYRS"), "Adrar Centre Rue des Martyrs");
    assert.equal(caseLatin("BENSOUNA H"), "Bensouna H");
  });

  it("leaves words that are already mixed or lower case alone", () => {
    assert.equal(caseLatin("Pharmacie Echefaa"), "Pharmacie Echefaa");
    assert.equal(caseLatin("MoKhtri M"), "MoKhtri M");
    assert.equal(caseLatin("cité Djamel 3"), "cité Djamel 3");
  });

  it("keeps acronyms, dotted initials, roman numerals and vowel-less tokens", () => {
    assert.equal(caseLatin("C.E.M BELLAZREG MOHAMED"), "C.E.M Bellazreg Mohamed");
    assert.equal(caseLatin("EPSP DE KOUASMIA"), "EPSP de Kouasmia");
    assert.equal(caseLatin("APC ORAN II"), "APC Oran II");
    assert.equal(caseLatin("REZKI M.A"), "Rezki M.A");
    assert.equal(caseLatin("ZI NEDJMA CNL"), "ZI Nedjma CNL");
    assert.equal(caseLatin("ROUTE NATIONALE N°06"), "Route Nationale N°06");
  });

  it("keeps the abbreviations found across the sector names", () => {
    assert.equal(caseLatin("STADE OMS AOULEF"), "Stade OMS Aoulef");
    assert.equal(caseLatin("EO ADRAR"), "EO Adrar");
    assert.equal(caseLatin("DFEP ADRAR"), "DFEP Adrar");
    assert.equal(caseLatin("OPOW CHLEF"), "OPOW Chlef");
  });

  it("handles elisions and hyphens", () => {
    assert.equal(caseLatin("RUE DE L'INDEPENDANCE"), "Rue de l'Independance");
    assert.equal(caseLatin("ECOLE D'AIN-TEMOUCHENT"), "Ecole d'Ain-Temouchent");
  });

  it("keeps a code of capitals joined to a number by a hyphen", () => {
    assert.equal(caseLatin("Ligne AD-1"), "Ligne AD-1");
    assert.equal(caseLatin("LIGNE AT-3 GARE"), "Ligne AT-3 Gare");
    assert.equal(caseLatin("DJANET / TISKA-DJANET"), "Djanet / Tiska-Djanet");
    assert.equal(caseLatin("ETUS-C CONSTANTINE"), "ETUS-C Constantine");
  });

  // #586: the cases below come from shipped values.
  it("cases a keep-list word after the article El/Al as a name", () => {
    assert.equal(caseLatin("STATION HAI EL BADR"), "Station Hai El Badr");
    assert.equal(caseLatin("Hai El-BADR"), "Hai El-Badr");
    assert.equal(caseLatin("RUE EL ALEM ABDEREZAK"), "Rue El Alem Abderezak");
    assert.equal(caseLatin("AGENCE BADR ORAN"), "Agence BADR Oran");
    assert.equal(caseLatin("ALEM M'CHEDELLAH"), "ALEM M'Chedellah");
  });

  it("capitalises the word after any one-letter elision", () => {
    assert.equal(caseLatin("MAQUAM E'CHAHID"), "Maquam E'Chahid");
    assert.equal(caseLatin("RUE Z'MIRLI"), "Rue Z'Mirli");
    assert.equal(caseLatin("CHAMBRE D'AGRICULTURE DE M'SILA"), "Chambre d'Agriculture de M'Sila");
    assert.equal(caseLatin("L'ECOLE"), "L'Ecole");
    assert.equal(caseLatin("OUED M'ZI"), "Oued M'Zi");
    assert.equal(caseLatin("RUE DE L'APC"), "Rue de l'APC");
  });

  // The French ordinal abbreviations follow the Académie française and the
  // Imprimerie nationale: 1er, 1re, then 2e, 3e, 4e. "1ère" and "4ème" are common
  // but not the rule, and the unaccented "1ere" and "4eme" are wrong in any style.
  // Only 1 takes "er" or "re": "1EME" reads "1er" (the masculine is the default
  // when the source gives no gender), and every other number takes "e", "2ER" too.
  it("writes French ordinals as 1er, 1re and 4e, joined to their number", () => {
    assert.equal(caseLatin("RUE 1 ER NOVEMBRE"), "Rue 1er Novembre");
    assert.equal(caseLatin("AVENUE DU 1ER NOVEMBRE"), "Avenue du 1er Novembre");
    assert.equal(caseLatin("1ERE PLAGE"), "1re Plage");
    assert.equal(caseLatin("1 ÈRE PLAGE"), "1re Plage");
    assert.equal(caseLatin("CITE SAADA 4EME TRANCHE"), "Cite Saada 4e Tranche");
    assert.equal(caseLatin("5 EME ARRONDISSEMENT"), "5e Arrondissement");
    assert.equal(caseLatin("2ÈME ETAGE"), "2e Etage");
    assert.equal(caseLatin("CITE ELNASSIM 3EM TRANCHE"), "Cite Elnassim 3e Tranche");
    assert.equal(caseLatin("RUE 1EME NOVEMBRE"), "Rue 1er Novembre");
    assert.equal(caseLatin("LOT 01 EM ILOT"), "Lot 01er Ilot");
    assert.equal(caseLatin("2ER ETAGE"), "2e Etage");
    assert.equal(caseLatin("21 ERE TRANCHE"), "21e Tranche");
  });

  // An ordinal before a month is a date, and the first of the month is always the
  // masculine "1er", whatever the source wrote, with its leading zero dropped. The
  // feminine "1re" stays for any other noun ("1re Tranche").
  it("writes the first of a month as 1er", () => {
    assert.equal(caseLatin("CENTRE VILLE PLACE 01 ERE NOUVEMBRE"), "Centre Ville Place 1er Nouvembre");
    assert.equal(caseLatin("CITE 1ERE NOVEMBRE"), "Cite 1er Novembre");
    assert.equal(caseLatin("RUE 01ER MAI"), "Rue 1er Mai");
    assert.equal(caseLatin("RUE 1 EME NOVAMBRE"), "Rue 1er Novambre");
    assert.equal(caseLatin("RUE DU 1ERE FÉVRIER"), "Rue du 1er Février");
    assert.equal(caseLatin("Cite 01 ERE Novembre"), "Cite 1er Novembre");
    assert.equal(caseLatin("01 ERE TRANCHE"), "01re Tranche");
    assert.equal(caseLatin("1ERE MAISON"), "1re Maison");
  });

  it("leaves an ordinal the source already wrote in lower case", () => {
    assert.equal(caseLatin("Rue 1ere Novembre"), "Rue 1ere Novembre");
    assert.equal(caseLatin("2ème étage"), "2ème étage");
    assert.equal(caseLatin("Ligne 4E"), "Ligne 4E");
  });

  it("cases a word glued to a number and keeps short codes", () => {
    assert.equal(caseLatin("CITE 119LOGEMENTS"), "Cite 119Logements");
    assert.equal(caseLatin("RUE 1ER NOVEMBRE1954"), "Rue 1er Novembre1954");
    assert.equal(caseLatin("CITE 5 JUILLET1962"), "Cite 5 Juillet1962");
    assert.equal(caseLatin("ESO001016"), "ESO001016");
    assert.equal(caseLatin("CITE BEIRA N61 SEC48"), "Cite Beira N61 SEC48");
    assert.equal(caseLatin("SETIF RP LS1 RN06"), "Setif RP LS1 RN06");
    assert.equal(caseLatin("EPLF2 UV06 OPGI3216"), "EPLF2 UV06 OPGI3216");
    assert.equal(caseLatin("ROUTE N°06 W.MILA"), "Route N°06 W.MILA");
  });

  it("writes the chahid abbreviation CH- as Ch-", () => {
    assert.equal(caseLatin("RUE CH-ZEROUAL TAHER"), "Rue Ch-Zeroual Taher");
    assert.equal(caseLatin("CHU CH-GUEVARA"), "CHU Ch-Guevara");
  });

  it("capitalises a particle that opens the name", () => {
    assert.equal(caseLatin("LES PINS"), "Les Pins");
  });

  it("never touches Arabic script", () => {
    assert.equal(caseLatin("مدرسة المعلام"), "مدرسة المعلام");
    assert.equal(caseLatin("PHARMACIE BELHACANE;صيدلية بلحسان"), "Pharmacie Belhacane;صيدلية بلحسان");
  });

  it("keeps every keep-list acronym as written", () => {
    for (const acronym of LATIN_CASE_KEEP) {
      assert.equal(caseLatin(`ECOLE ${acronym} ORAN`), `Ecole ${acronym} Oran`);
    }
  });
});

describe("caseLatinChanges", () => {
  it("lists each word the rule changes, in order, and nothing else", () => {
    assert.deepEqual(caseLatinChanges("EPSP DE KOUASMIA 3 مدرسة"), [
      { from: "DE", to: "de" },
      { from: "KOUASMIA", to: "Kouasmia" },
    ]);
    assert.deepEqual(caseLatinChanges("Adrar Centre"), []);
    assert.deepEqual(caseLatinChanges("RUE 1 ER"), [
      { from: "RUE", to: "Rue" },
      { from: "1 ER", to: "1er" },
    ]);
    assert.deepEqual(caseLatinChanges("4 EME"), [{ from: "4 EME", to: "4e" }]);
  });
});
